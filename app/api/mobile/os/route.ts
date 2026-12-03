// App nativo — Ordens de serviço da equipe: lista por situação (com busca) e as opções para abrir uma OS nova
// (clientes e técnicos). Só a equipe interna enxerga; cliente e técnico usam as próprias telas.
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const STAFF = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];
const FILTERS: Record<string, string[] | null> = {
  abertas: ["aberta", "a_caminho", "em_andamento"],
  sem_tecnico: ["aberta"],
  concluidas: ["concluida"],
  canceladas: ["cancelada"],
  todas: null,
};

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  if (!STAFF.includes(session.user.role ?? "")) return NextResponse.json({ error: "Área da equipe." }, { status: 403 });

  const sp = new URL(req.url).searchParams;
  const filtro = sp.get("filtro") && sp.get("filtro")! in FILTERS ? sp.get("filtro")! : "abertas";
  const q = (sp.get("q") || "").trim().slice(0, 80);
  const statuses = FILTERS[filtro];

  const where: any = {
    ...(statuses ? { status: { in: statuses } } : {}),
    ...(filtro === "sem_tecnico" ? { technicianId: null } : {}),
    ...(q
      ? { OR: [{ code: { contains: q, mode: "insensitive" } }, { city: { contains: q, mode: "insensitive" } }, { client: { nomeFantasia: { contains: q, mode: "insensitive" } } }] }
      : {}),
  };

  const [orders, clients, technicians] = await Promise.all([
    prisma.serviceOrder.findMany({
      where,
      include: { client: { select: { nomeFantasia: true } }, technician: { select: { name: true } } },
      orderBy: [{ scheduledAt: { sort: "asc", nulls: "first" } }, { createdAt: "desc" }],
      take: 80,
    }),
    sp.get("opcoes")
      ? prisma.client.findMany({ where: { active: true }, select: { id: true, nomeFantasia: true, addressCity: true, addressStreet: true, addressNumber: true }, orderBy: { nomeFantasia: "asc" }, take: 300 })
      : Promise.resolve([]),
    sp.get("opcoes")
      ? prisma.technician.findMany({ where: { active: true }, select: { id: true, name: true, cities: true }, orderBy: { name: "asc" }, take: 100 })
      : Promise.resolve([]),
  ]);

  return NextResponse.json(
    {
      filtro,
      orders: orders.map((os) => ({
        id: os.id,
        code: os.code,
        type: os.type,
        status: os.status,
        priority: os.priority,
        city: os.city,
        clientName: os.client.nomeFantasia,
        technicianName: os.technician?.name ?? null,
        scheduledAt: os.scheduledAt,
        totalValue: os.totalValue ? Number(os.totalValue) : null,
      })),
      clients,
      technicians,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
