// App nativo — Administração: números do dia/mês, OS de hoje, alertas de estoque e listas para "ver como cliente/técnico".
// Só a equipe (mesma lista de papéis que pode "ver como" no site).
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const STAFF = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  if (!STAFF.includes(session.user.role ?? "")) return NextResponse.json({ error: "Área da equipe." }, { status: 403 });

  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const [osPorStatus, hoje, faturado, aReceber, leadsNovos, parts, clients, technicians, semTecnico] = await Promise.all([
    prisma.serviceOrder.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.serviceOrder.findMany({
      where: { scheduledAt: { gte: dayStart, lt: dayEnd }, status: { not: "cancelada" } },
      include: { client: { select: { nomeFantasia: true } }, technician: { select: { name: true } } },
      orderBy: { scheduledAt: "asc" },
      take: 30,
    }),
    prisma.invoice.aggregate({ _sum: { total: true }, where: { status: "paga", paidAt: { gte: monthStart, lt: monthEnd } } }),
    prisma.invoice.aggregate({ _sum: { total: true }, _count: { _all: true }, where: { status: { in: ["pendente", "atrasada"] } } }),
    prisma.lead.count({ where: { status: "novo" } }),
    prisma.part.findMany({ where: { active: true }, select: { id: true, name: true, stockQty: true, minStockQty: true } }),
    prisma.client.findMany({ where: { active: true }, select: { id: true, nomeFantasia: true, addressCity: true }, orderBy: { nomeFantasia: "asc" }, take: 200 }),
    prisma.technician.findMany({ where: { active: true }, select: { id: true, name: true, cities: true }, orderBy: { name: "asc" } }),
    prisma.serviceOrder.count({ where: { status: { in: ["aberta", "a_caminho", "em_andamento"] }, technicianId: null } }),
  ]);

  const status = Object.fromEntries(osPorStatus.map((s) => [s.status, s._count._all]));
  const estoqueBaixo = parts.filter((p) => p.stockQty <= p.minStockQty).map((p) => ({ id: p.id, name: p.name, stockQty: p.stockQty, minStockQty: p.minStockQty }));

  return NextResponse.json(
    {
      usuario: { name: session.user.name ?? null, role: session.user.role ?? null },
      numeros: {
        osAbertas: (status["aberta"] ?? 0) + (status["a_caminho"] ?? 0) + (status["em_andamento"] ?? 0),
        osHoje: hoje.length,
        faturadoMes: Number(faturado._sum.total ?? 0),
        aReceber: Number(aReceber._sum.total ?? 0),
        cobrancasPendentes: aReceber._count._all,
        leadsNovos,
        estoqueBaixo: estoqueBaixo.length,
        semTecnico,
      },
      osPorStatus: status,
      hoje: hoje.map((os) => ({
        id: os.id,
        code: os.code,
        type: os.type,
        status: os.status,
        clientName: os.client.nomeFantasia,
        technicianName: os.technician?.name ?? null,
        scheduledAt: os.scheduledAt ? os.scheduledAt.toISOString() : null,
        city: os.city,
      })),
      estoqueBaixo,
      clientes: clients,
      tecnicos: technicians,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
