import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata = { title: "Financeiro · Service Clinic" };

const brl = (v: unknown) => Number(v ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const mesLabel = (d: Date) => d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");

export default async function FinanceiroPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?next=/financeiro");
  if (!["admin", "gerente", "financeiro"].includes(session.user.role ?? "")) redirect("/dashboard");

  const now = new Date();
  const som = new Date(now.getFullYear(), now.getMonth(), 1);
  const inicio6 = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [pagas, aReceber, atrasadas, loja, osConcluidas, abertas, pagas6] = await Promise.all([
    prisma.invoice.aggregate({ _sum: { total: true }, _count: true, where: { status: "paga", paidAt: { gte: som } } }),
    prisma.invoice.aggregate({ _sum: { total: true }, _count: true, where: { status: "pendente", dueDate: { gte: now } } }),
    prisma.invoice.aggregate({ _sum: { total: true }, _count: true, where: { OR: [{ status: "atrasada" }, { status: "pendente", dueDate: { lt: now } }] } }),
    prisma.partOrder.aggregate({ _sum: { total: true }, _count: true, where: { status: { in: ["pago", "preparando", "enviado", "entregue"] }, paidAt: { gte: som } } }),
    prisma.serviceOrder.aggregate({ _sum: { totalValue: true }, _count: true, where: { status: "concluida", finishedAt: { gte: som } } }),
    prisma.invoice.findMany({
      where: { status: { in: ["pendente", "atrasada"] } },
      orderBy: { dueDate: "asc" },
      take: 10,
      include: { client: { select: { nomeFantasia: true } } },
    }),
    prisma.invoice.findMany({ where: { status: "paga", paidAt: { gte: inicio6 } }, select: { paidAt: true, total: true } }),
  ]);

  // receita por mês (últimos 6 meses), somada em JS
  const meses = Array.from({ length: 6 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - 5 + i, 1));
  const serie = meses.map((m) => ({
    label: mesLabel(m),
    valor: pagas6.filter((p) => p.paidAt && p.paidAt.getFullYear() === m.getFullYear() && p.paidAt.getMonth() === m.getMonth()).reduce((s, p) => s + Number(p.total), 0),
  }));
  const maxSerie = Math.max(1, ...serie.map((s) => s.valor));

  const kpis = [
    { t: "Faturado no mês", v: brl(pagas._sum.total), s: `${pagas._count} fatura(s) paga(s)` },
    { t: "A receber (no prazo)", v: brl(aReceber._sum.total), s: `${aReceber._count} fatura(s) em aberto` },
    { t: "Em atraso", v: brl(atrasadas._sum.total), s: `${atrasadas._count} fatura(s) vencida(s)`, alerta: atrasadas._count > 0 },
    { t: "Vendas da loja no mês", v: brl(loja._sum.total), s: `${loja._count} pedido(s) pagos` },
    { t: "Serviços concluídos no mês", v: brl(osConcluidas._sum.totalValue), s: `${osConcluidas._count} ordem(ns) de serviço` },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/areas" className="text-sm text-fg-muted hover:text-brand">← Central de áreas</Link>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-fg">Financeiro</h1>
      <p className="mt-1 text-fg-muted">Recebimentos, atrasos e receita — atualizado a cada carregamento.</p>

      <section aria-labelledby="kpis" className="mt-6">
        <h2 id="kpis" className="sr-only">Indicadores do mês</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kpis.map((k) => (
            <Card key={k.t} className={k.alerta ? "border-red-400/60" : undefined}>
              <p className="text-sm text-fg-muted">{k.t}</p>
              <p className={`mt-1 font-display text-3xl font-bold ${k.alerta ? "text-red-600" : "text-fg"}`}>{k.v}</p>
              <p className="mt-1 text-sm text-fg-muted">{k.s}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="serie" className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <h2 id="serie" className="font-display text-lg font-semibold text-fg">Receita recebida nos últimos 6 meses</h2>
        {serie.every((s) => s.valor === 0) ? (
          <p className="mt-3 text-sm text-fg-muted">Ainda não há faturas pagas no período.</p>
        ) : (
          <div className="mt-4 flex items-end gap-3" role="img" aria-label={`Receita por mês: ${serie.map((s) => `${s.label} ${brl(s.valor)}`).join(", ")}`}>
            {serie.map((s) => (
              <div key={s.label} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs text-fg-muted">{brl(s.valor)}</span>
                <div className="w-full rounded-t-md bg-brand" style={{ height: `${Math.max(4, Math.round((s.valor / maxSerie) * 140))}px` }} />
                <span className="text-xs font-medium text-fg">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="abertas" className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <h2 id="abertas" className="font-display text-lg font-semibold text-fg">Faturas em aberto (mais antigas primeiro)</h2>
        {abertas.length === 0 ? (
          <p className="mt-3 text-sm text-fg-muted">Nenhuma fatura em aberto. Tudo em dia.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-fg-muted">
                <tr><th className="py-2 pr-4 font-medium">Fatura</th><th className="py-2 pr-4 font-medium">Cliente</th><th className="py-2 pr-4 font-medium">Vencimento</th><th className="py-2 pr-4 font-medium">Situação</th><th className="py-2 text-right font-medium">Valor</th></tr>
              </thead>
              <tbody>
                {abertas.map((f) => {
                  const vencida = f.status === "atrasada" || f.dueDate < now;
                  return (
                    <tr key={f.id} className="border-t border-border">
                      <td className="py-2 pr-4 font-mono text-xs text-fg">{f.number}</td>
                      <td className="py-2 pr-4 text-fg">{f.client.nomeFantasia}</td>
                      <td className="py-2 pr-4 text-fg">{f.dueDate.toLocaleDateString("pt-BR")}</td>
                      <td className="py-2 pr-4"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${vencida ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}>{vencida ? "Vencida" : "A vencer"}</span></td>
                      <td className="py-2 text-right font-medium text-fg">{brl(f.total)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
