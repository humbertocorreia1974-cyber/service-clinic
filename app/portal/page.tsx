import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Building2, ClipboardList, Receipt, CheckCircle2, FileText, Package, ChevronRight, CalendarPlus, History } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PortalServiceOrderCard } from "./service-order-card";
import { buildPixPayload, getPixConfig } from "@/lib/pix";
import { isMercadoPagoConfigured } from "@/lib/mercadopago";
import { RoleHero, HeroStat, PreviewBanner, SectionHeading, EmptyState, brl } from "@/components/role-ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Portal do cliente · Service Clinic" };

const PART_ORDER_STATUS_LABEL: Record<string, { label: string; tone: string }> = {
  aguardando_pagamento: { label: "Aguardando pagamento", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  pago: { label: "Pago", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  preparando: { label: "Preparando envio", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  enviado: { label: "Enviado", tone: "bg-sky-50 text-sky-800 ring-sky-200" },
  entregue: { label: "Entregue", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  cancelado: { label: "Cancelado", tone: "bg-red-50 text-red-700 ring-red-200" },
};

const LAUDO_TYPE_LABEL: Record<string, string> = {
  tecnico: "Laudo técnico",
  higienizacao_ac: "Higienização de AC",
  pmoc: "PMOC",
  biosseguranca: "Biossegurança",
};

const STAFF_PREVIEW = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];

export default async function PortalPage({ searchParams }: { searchParams?: { cliente?: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?next=/portal");

  const preview = !!searchParams?.cliente && STAFF_PREVIEW.includes(session.user.role ?? "");
  const client = preview
    ? await prisma.client.findUnique({ where: { id: searchParams!.cliente! } })
    : await prisma.client.findUnique({ where: { userId: session.user.id } });
  if (!client) redirect("/dashboard");

  const [orders, partOrders, laudos] = await Promise.all([
    prisma.serviceOrder.findMany({
      where: { clientId: client.id, status: { not: "cancelada" } },
      include: {
        technician: { select: { name: true, phone: true } },
        review: { select: { rating: true, comment: true } },
        invoiceItems: { include: { invoice: { select: { id: true, status: true, total: true } } } },
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    // PartOrder tem FK real (clientId) pro Client. Mantemos o fallback por
    // e-mail só para pedidos antigos/anônimos ainda não linkados (a loja de
    // peças também é usada por visitantes não logados) — ver
    // scripts/backfill-partorder-clientid.mjs.
    prisma.partOrder.findMany({
      where: {
        OR: [
          { clientId: client.id },
          { AND: [{ clientId: null }, { customerEmail: { equals: client.email, mode: "insensitive" } }] },
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.laudo.findMany({
      where: { clientId: client.id, status: { in: ["emitido", "assinado", "arquivado"] } },
      select: { id: true, code: true, type: true, title: true, status: true, signedAt: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  const pixConfig = getPixConfig();
  const mercadoPagoEnabled = isMercadoPagoConfigured();

  const cards = orders.map((os) => {
    const pendingInvoiceItem = os.invoiceItems.find((i) => i.invoice.status === "pendente");
    const pendingInvoiceTotal = pendingInvoiceItem ? Number(pendingInvoiceItem.invoice.total) : null;
    const pendingInvoiceId = pendingInvoiceItem ? pendingInvoiceItem.invoice.id : null;
    // O payload Pix inclui o valor, então é gerado aqui (server-side) por cobrança.
    const pixPayload =
      pixConfig && pendingInvoiceTotal
        ? buildPixPayload({ key: pixConfig.key, merchantName: pixConfig.merchantName, merchantCity: pixConfig.merchantCity, amount: pendingInvoiceTotal, txid: os.code })
        : null;
    return { os, pendingInvoiceTotal, pendingInvoiceId, pixPayload };
  });
  const abertas = cards.filter((c) => c.os.status !== "concluida");
  const concluidas = cards.filter((c) => c.os.status === "concluida");
  const aPagar = cards.reduce((s, c) => s + (c.pendingInvoiceTotal ?? 0), 0);

  const renderCard = (c: (typeof cards)[number]) => (
    <PortalServiceOrderCard
      key={c.os.id}
      id={c.os.id}
      code={c.os.code}
      type={c.os.type}
      status={c.os.status}
      technicianName={c.os.technician?.name ?? null}
      technicianPhone={c.os.technician?.phone ?? null}
      scheduledAt={c.os.scheduledAt ? c.os.scheduledAt.toISOString() : null}
      totalValue={c.os.totalValue ? Number(c.os.totalValue) : null}
      clientApprovedAt={c.os.clientApprovedAt ? c.os.clientApprovedAt.toISOString() : null}
      review={c.os.review ? { rating: c.os.review.rating, comment: c.os.review.comment } : null}
      pendingInvoiceTotal={c.pendingInvoiceTotal}
      pendingInvoiceId={c.pendingInvoiceId}
      pixPayload={c.pixPayload}
      mercadoPagoEnabled={mercadoPagoEnabled}
      readOnly={preview}
    />
  );

  return (
    <div className="pb-36">
      <RoleHero image="/photos/clinic-reception.png" icon={Building2} eyebrow="Portal do cliente" title={`Olá, ${client.nomeFantasia}`} subtitle="Acompanhe seus atendimentos, pagamentos e laudos.">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <HeroStat icon={ClipboardList} value={String(abertas.length)} label="Em andamento" />
          <HeroStat icon={Receipt} value={aPagar ? brl(aPagar) : "R$ 0"} label="A pagar" />
          <HeroStat icon={CheckCircle2} value={String(concluidas.length)} label="Concluídas" />
        </div>
        {!preview ? (
          <Link href="/orcamento" className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-white shadow-lg shadow-black/20 transition hover:brightness-110">
            <CalendarPlus className="h-5 w-5" aria-hidden="true" />
            Pedir novo atendimento
          </Link>
        ) : null}
      </RoleHero>

      {preview ? (
        <PreviewBanner>
          <strong>Modo visualização:</strong> você está vendo o portal de <strong>{client.nomeFantasia}</strong>, como o cliente enxerga. Aprovar, pagar e avaliar são exclusivos dele.
        </PreviewBanner>
      ) : null}

      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading icon={ClipboardList} title="Em andamento" count={abertas.length} />
        <div className="space-y-4">
          {abertas.length ? abertas.map(renderCard) : <EmptyState icon={ClipboardList} title="Nenhum atendimento em andamento" hint="Quando você pedir um serviço, ele aparece aqui com o técnico e o horário." />}
        </div>

        {concluidas.length ? (
          <>
            <SectionHeading icon={History} title="Concluídas" count={concluidas.length} />
            <div className="space-y-4">{concluidas.map(renderCard)}</div>
          </>
        ) : null}

        <SectionHeading icon={FileText} title="Laudos técnicos" count={laudos.length} />
        <div className="space-y-3">
          {laudos.length === 0 ? (
            <EmptyState icon={FileText} title="Nenhum laudo finalizado ainda" hint="Os laudos emitidos pela nossa equipe ficam guardados aqui." />
          ) : (
            laudos.map((laudo) => (
              <Link key={laudo.id} href={`/laudos/${laudo.id}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-fg">{laudo.title}</p>
                  <p className="mt-0.5 text-xs text-fg-muted">{LAUDO_TYPE_LABEL[laudo.type] ?? laudo.type} · {laudo.code}</p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-fg-muted" aria-hidden="true" />
              </Link>
            ))
          )}
        </div>

        <SectionHeading icon={Package} title="Pedidos na loja de peças" count={partOrders.length} />
        <div className="space-y-3">
          {partOrders.length === 0 ? (
            <EmptyState icon={Package} title="Nenhum pedido de peças ainda" hint="Compre peças originais na nossa loja e acompanhe a entrega por aqui." />
          ) : (
            partOrders.map((order) => {
              const status = PART_ORDER_STATUS_LABEL[order.status] ?? { label: order.status, tone: "bg-slate-100 text-slate-700 ring-slate-200" };
              return (
                <Link key={order.id} href={`/pecas/pedido/${order.id}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Package className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-fg">Pedido {order.code}</p>
                    <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${status.tone}`}>{status.label}</span>
                  </div>
                  <span className="shrink-0 font-display text-base font-bold text-fg">{brl(Number(order.total))}</span>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
