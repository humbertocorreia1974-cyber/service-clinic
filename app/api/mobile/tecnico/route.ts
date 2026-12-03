// App nativo — Minhas ordens de serviço (técnico). Mesmas consultas e filtros de /tecnico (período, turno, região, "ver como").
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const STAFF_PREVIEW = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];

function rangeFor(periodo: string, turno: string | null) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  if (periodo === "semana") end.setDate(end.getDate() + 7);
  else if (periodo === "mes") end.setMonth(end.getMonth() + 1);
  else {
    end.setDate(end.getDate() + 1);
    if (turno === "manha") end.setHours(12, 0, 0, 0);
    else if (turno === "tarde") start.setHours(12, 0, 0, 0);
  }
  return { start, end };
}

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  const sp = new URL(req.url).searchParams;
  const tid = sp.get("tecnico");
  const preview = !!tid && STAFF_PREVIEW.includes(session.user.role ?? "");
  const technician = preview
    ? await prisma.technician.findUnique({ where: { id: tid as string } })
    : await prisma.technician.findUnique({ where: { userId: session.user.id } });
  if (!technician) return NextResponse.json({ error: "Esta conta não é de técnico." }, { status: 404 });

  const periodo = ["hoje", "semana", "mes"].includes(sp.get("periodo") ?? "") ? (sp.get("periodo") as string) : "hoje";
  const turno = sp.get("turno") === "manha" || sp.get("turno") === "tarde" ? (sp.get("turno") as string) : null;
  const regiao = sp.get("regiao") || null;
  const { start, end } = rangeFor(periodo, turno);

  const orders = await prisma.serviceOrder.findMany({
    where: {
      assignedToId: technician.userId,
      status: { not: "cancelada" },
      ...(regiao ? { city: regiao } : {}),
      OR: [{ scheduledAt: { gte: start, lt: end } }, { scheduledAt: null }],
    },
    include: {
      client: { select: { nomeFantasia: true, addressStreet: true, addressNumber: true, phone: true, whatsapp: true, latitude: true, longitude: true } },
      invoiceItems: { select: { id: true } },
    },
    orderBy: { scheduledAt: "asc" },
    take: 50,
  });

  return NextResponse.json(
    {
      preview,
      technician: { id: technician.id, name: technician.name, cities: technician.cities },
      filtro: { periodo, turno, regiao },
      orders: orders.map((os) => ({
        id: os.id,
        code: os.code,
        type: os.type,
        status: os.status,
        priority: os.priority,
        description: os.description,
        clientName: os.client.nomeFantasia,
        clientPhone: os.client.whatsapp || os.client.phone || null,
        address: `${os.client.addressStreet ?? ""} ${os.client.addressNumber ?? ""}`.trim(),
        city: os.city,
        latitude: os.client.latitude,
        longitude: os.client.longitude,
        scheduledAt: os.scheduledAt ? os.scheduledAt.toISOString() : null,
        totalValue: os.totalValue ? Number(os.totalValue) : null,
        materialsPlanned: os.materialsPlanned,
        materialsUsed: os.materialsUsed,
        hasCharge: os.invoiceItems.length > 0,
      })),
    },
    { headers: { "cache-control": "no-store" } },
  );
}
