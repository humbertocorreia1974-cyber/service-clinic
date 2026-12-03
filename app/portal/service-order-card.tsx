"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, CalendarClock, Phone, Banknote, CheckCircle2, CreditCard, Star, Send, Loader2, Receipt, ThumbsUp } from "lucide-react";
import { PixQrCode } from "@/components/pix-qrcode";
import { StatusBadge, TYPE_LABEL, brl } from "@/components/role-ui";

const btn = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50";
const primary = `${btn} bg-brand text-white shadow-md shadow-brand/25 hover:brightness-110`;
const secondary = `${btn} border border-border bg-surface text-fg hover:border-brand/50 hover:bg-brand/5`;

export function PortalServiceOrderCard({
  id,
  code,
  type,
  status,
  technicianName,
  technicianPhone,
  scheduledAt,
  totalValue,
  clientApprovedAt,
  review,
  pendingInvoiceTotal,
  pendingInvoiceId,
  pixPayload,
  mercadoPagoEnabled,
  readOnly,
}: {
  id: string;
  code: string;
  type: string;
  status: string;
  technicianName: string | null;
  technicianPhone?: string | null;
  scheduledAt: string | null;
  totalValue: number | null;
  clientApprovedAt: string | null;
  review: { rating: number; comment: string | null } | null;
  pendingInvoiceTotal: number | null;
  pendingInvoiceId: string | null;
  pixPayload: string | null;
  mercadoPagoEnabled: boolean;
  readOnly?: boolean;
}) {
  const router = useRouter();
  const [aprovando, setAprovando] = useState(false);
  const [aprovado, setAprovado] = useState(!!clientApprovedAt);
  const [avaliando, setAvaliando] = useState(false);
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState("");
  const [enviado, setEnviado] = useState(!!review);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pagando, setPagando] = useState(false);

  async function aprovar() {
    if (!window.confirm(`Confirma a aprovação de ${brl(totalValue)} para ${code}?`)) return;
    setAprovando(true);
    setErro(null);
    try {
      const res = await fetch(`/api/service-orders/${id}/approve`, { method: "POST" });
      if (!res.ok) throw new Error("Falha ao aprovar");
      setAprovado(true);
      router.refresh();
    } catch {
      setErro("Não foi possível aprovar agora. Tente de novo.");
    } finally {
      setAprovando(false);
    }
  }

  async function pagarOnline() {
    if (!pendingInvoiceId) return;
    setPagando(true);
    setErro(null);
    try {
      const res = await fetch("/api/mercadopago/create-preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId: pendingInvoiceId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.initPoint) throw new Error(data?.error ?? "Falha ao iniciar pagamento");
      window.location.href = data.initPoint;
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível iniciar o pagamento agora.");
      setPagando(false);
    }
  }

  async function enviarAvaliacao() {
    setErro(null);
    setEnviando(true);
    try {
      const res = await fetch(`/api/service-orders/${id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: nota, comment: comentario || null }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Falha ao enviar avaliação");
      }
      setEnviado(true);
      setAvaliando(false);
      router.refresh();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro inesperado");
    } finally {
      setEnviando(false);
    }
  }

  const quando = scheduledAt
    ? new Date(scheduledAt).toLocaleString("pt-BR", { weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    : "Sem horário marcado";

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-fg-muted">{code}</p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-fg">{TYPE_LABEL[type] ?? type}</h3>
          </div>
          <StatusBadge status={status} />
        </div>

        <ul className="mt-3 space-y-1.5 text-sm text-fg-muted">
          <li className="flex items-center gap-2">
            <User className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            Técnico: <span className="font-medium text-fg">{technicianName ?? "aguardando atribuição"}</span>
          </li>
          <li className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {quando}
          </li>
          {totalValue ? (
            <li className="flex items-center gap-2">
              <Banknote className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              Valor: <span className="font-semibold text-fg">{brl(totalValue)}</span>
            </li>
          ) : null}
        </ul>

        {technicianPhone && status !== "concluida" ? (
          <a href={`tel:${technicianPhone.replace(/[^\d+]/g, "")}`} className={`${secondary} mt-4 w-full sm:w-auto`}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Ligar para o técnico
          </a>
        ) : null}
      </div>

      {pendingInvoiceTotal ? (
        <div className="border-t border-border bg-surface-2/50 p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-fg">
            <Receipt className="h-4 w-4 text-accent" aria-hidden="true" />
            Cobrança enviada: <span className="font-display text-base">{brl(pendingInvoiceTotal)}</span>
          </p>
          {pixPayload ? (
            <PixQrCode payload={pixPayload} amountLabel={brl(pendingInvoiceTotal)} />
          ) : (
            <p className="mt-1 text-sm text-fg-muted">
              Pague via Pix, cartão ou dinheiro diretamente com nossa equipe — a confirmação do recebimento é feita manualmente.
            </p>
          )}
          {mercadoPagoEnabled && pendingInvoiceId ? (
            <button type="button" onClick={pagarOnline} disabled={pagando || readOnly} className={`${secondary} mt-3 w-full`}>
              {pagando ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <CreditCard className="h-4 w-4" aria-hidden="true" />}
              {pagando ? "Abrindo pagamento…" : "Pagar online (cartão, boleto ou Pix)"}
            </button>
          ) : null}
        </div>
      ) : null}

      {totalValue && !aprovado && status !== "concluida" ? (
        <div className="border-t border-border p-4 sm:p-5">
          <button type="button" onClick={aprovar} disabled={aprovando || readOnly} className={`${primary} w-full`}>
            {aprovando ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <ThumbsUp className="h-4 w-4" aria-hidden="true" />}
            {aprovando ? "Aprovando…" : "Aprovar orçamento e execução"}
          </button>
        </div>
      ) : null}
      {aprovado && status !== "concluida" ? (
        <p className="flex items-center gap-2 border-t border-border px-4 py-3 text-sm font-medium text-emerald-700 sm:px-5">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Orçamento aprovado.
        </p>
      ) : null}

      {status === "concluida" && !enviado ? (
        <div className="border-t border-border p-4 sm:p-5">
          {!avaliando ? (
            <button type="button" onClick={() => setAvaliando(true)} disabled={readOnly} className={`${secondary} w-full sm:w-auto`}>
              <Star className="h-4 w-4 text-accent" aria-hidden="true" />
              Avaliar atendimento
            </button>
          ) : (
            <div className="space-y-3">
              <p className="font-semibold text-fg">Como foi o atendimento?</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setNota(n)} aria-label={`${n} estrela(s)`} className="p-1">
                    <Star className={`h-8 w-8 ${n <= nota ? "fill-accent text-accent" : "text-fg-muted/40"}`} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <textarea
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                rows={3}
                placeholder="Conte como foi (opcional)"
                className="w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-base text-fg outline-none focus-visible:border-brand sm:text-sm"
              />
              <button type="button" onClick={enviarAvaliacao} disabled={enviando} className={primary}>
                {enviando ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                Enviar avaliação
              </button>
            </div>
          )}
        </div>
      ) : null}

      {enviado && review ? (
        <div className="border-t border-border p-4 text-sm sm:p-5">
          <div className="flex gap-0.5" aria-label={`Nota ${review.rating} de 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className={`h-5 w-5 ${n <= review.rating ? "fill-accent text-accent" : "text-fg-muted/40"}`} aria-hidden="true" />
            ))}
          </div>
          {review.comment ? <p className="mt-1.5 text-fg-muted">“{review.comment}”</p> : null}
        </div>
      ) : null}

      {erro ? <p role="alert" className="border-t border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:px-5">{erro}</p> : null}
    </article>
  );
}
