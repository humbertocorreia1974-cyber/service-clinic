"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Car, PlayCircle, CheckCircle2, Wrench, Receipt, MapPin, Phone, MessageCircle, Save, Loader2, Banknote, AlertTriangle } from "lucide-react";
import { StatusBadge, TYPE_LABEL, brl } from "@/components/role-ui";

const NEXT_ACTION: Record<string, { label: string; confirm: string; icon: LucideIcon }> = {
  aberta: { label: "Estou a caminho", confirm: "Avisar o cliente que você está a caminho?", icon: Car },
  a_caminho: { label: "Iniciar atendimento", confirm: "Iniciar o atendimento agora?", icon: PlayCircle },
  em_andamento: { label: "Concluir serviço", confirm: "Marcar o serviço como concluído?", icon: CheckCircle2 },
};

const btn = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50";
const primary = `${btn} bg-brand text-white shadow-md shadow-brand/25 hover:brightness-110`;
const secondary = `${btn} border border-border bg-surface text-fg hover:border-brand/50 hover:bg-brand/5`;
const quick = "inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-surface-2 px-3 text-sm font-semibold text-brand transition-colors hover:bg-brand/10";

function hora(iso: string | null) {
  return iso ? new Date(iso).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "—";
}
function dia(iso: string | null) {
  return iso ? new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "") : "sem data";
}

export function TecnicoServiceOrderRow({
  id,
  code,
  type,
  status,
  priority,
  description,
  clientName,
  clientPhone,
  address,
  city,
  latitude,
  longitude,
  scheduledAt,
  totalValue,
  materialsPlanned,
  materialsUsed,
  hasCharge,
  readOnly,
}: {
  id: string;
  code: string;
  type: string;
  status: string;
  priority: string | null;
  description: string | null;
  clientName: string;
  clientPhone: string | null;
  address: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
  scheduledAt: string | null;
  totalValue: number | null;
  materialsPlanned: string | null;
  materialsUsed: string | null;
  hasCharge: boolean;
  readOnly?: boolean;
}) {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [pending, setPending] = useState<string | null>(null);
  const [showMateriais, setShowMateriais] = useState(false);
  const [planned, setPlanned] = useState(materialsPlanned ?? "");
  const [used, setUsed] = useState(materialsUsed ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [cobrado, setCobrado] = useState(hasCharge);

  const next = NEXT_ACTION[currentStatus];
  const urgente = priority && priority !== "normal" && priority !== "baixa";
  const mapsHref = latitude != null && longitude != null
    ? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address} ${city}`)}`;
  const phoneDigits = clientPhone ? clientPhone.replace(/\D/g, "").replace(/^55/, "") : "";

  async function avancarStatus() {
    if (!next || !window.confirm(next.confirm)) return;
    setPending("status");
    setErro(null);
    try {
      const res = await fetch(`/api/service-orders/${id}/status`, { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Falha ao atualizar status");
      setCurrentStatus(data.serviceOrder.status);
      router.refresh();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro inesperado");
    } finally {
      setPending(null);
    }
  }

  async function salvarMateriais() {
    setPending("mat");
    setErro(null);
    setMsg(null);
    try {
      const res = await fetch(`/api/service-orders/${id}/materials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materialsPlanned: planned, materialsUsed: used }),
      });
      if (!res.ok) throw new Error("Falha ao salvar materiais");
      setMsg("Materiais salvos.");
      router.refresh();
    } catch {
      setErro("Não foi possível salvar os materiais.");
    } finally {
      setPending(null);
    }
  }

  async function enviarCobranca() {
    if (!window.confirm(`Enviar cobrança de ${brl(totalValue)} para ${clientName}?`)) return;
    setPending("charge");
    setErro(null);
    try {
      const res = await fetch(`/api/service-orders/${id}/charge`, { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Falha ao enviar cobrança");
      setCobrado(true);
      router.refresh();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro inesperado");
    } finally {
      setPending(null);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="flex items-start gap-4 p-4 sm:p-5">
        <div className={`flex w-16 shrink-0 flex-col items-center rounded-xl py-2.5 ${urgente ? "bg-red-50 text-red-700" : "bg-brand/10 text-brand"}`}>
          <span className="font-display text-lg font-bold leading-none">{hora(scheduledAt)}</span>
          <span className="mt-1 text-[11px] font-semibold uppercase">{dia(scheduledAt)}</span>
          {urgente ? (
            <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-bold uppercase">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              {priority}
            </span>
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-bold text-fg">{clientName}</h3>
          <p className="mt-0.5 text-xs font-semibold text-fg-muted">
            {code} · {TYPE_LABEL[type] ?? type}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={currentStatus} />
            {totalValue ? (
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-fg">
                <Banknote className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                {brl(totalValue)}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {description ? <p className="px-4 pb-2 text-sm leading-relaxed text-fg-muted sm:px-5">{description}</p> : null}

      <div className="flex items-center gap-2 px-4 text-sm text-fg-muted sm:px-5">
        <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
        <span className="truncate">{address ? `${address}, ` : ""}{city}</span>
      </div>

      <div className="mt-3 flex gap-2 px-4 sm:px-5">
        <a href={mapsHref} target="_blank" rel="noopener" className={quick}>
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Rota
        </a>
        {phoneDigits ? (
          <>
            <a href={`tel:+55${phoneDigits}`} className={quick}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Ligar
            </a>
            <a href={`https://wa.me/55${phoneDigits}`} target="_blank" rel="noopener" className={quick}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-border bg-surface-2/50 p-4 sm:px-5">
        {next ? (
          <button type="button" onClick={avancarStatus} disabled={!!pending || readOnly} className={`${primary} flex-1`}>
            {pending === "status" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <next.icon className="h-4 w-4" aria-hidden="true" />}
            {pending === "status" ? "Salvando…" : next.label}
          </button>
        ) : null}
        <button type="button" onClick={() => setShowMateriais((v) => !v)} className={secondary} aria-expanded={showMateriais}>
          <Wrench className="h-4 w-4" aria-hidden="true" />
          Materiais
        </button>
        {currentStatus === "concluida" && totalValue ? (
          cobrado ? (
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Cobrança enviada
            </span>
          ) : (
            <button type="button" onClick={enviarCobranca} disabled={!!pending || readOnly} className={secondary}>
              {pending === "charge" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Receipt className="h-4 w-4" aria-hidden="true" />}
              Enviar cobrança
            </button>
          )
        ) : null}
      </div>

      {showMateriais ? (
        <div className="space-y-3 border-t border-border p-4 sm:px-5">
          <div>
            <label htmlFor={`mp-${id}`} className="mb-1 block text-xs font-semibold text-fg-muted">Material previsto</label>
            <textarea
              id={`mp-${id}`}
              value={planned}
              onChange={(e) => setPlanned(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-base text-fg outline-none focus-visible:border-brand sm:text-sm"
              placeholder="Ex.: 1 kit de filtro, 2 m de mangueira"
            />
          </div>
          <div>
            <label htmlFor={`mu-${id}`} className="mb-1 block text-xs font-semibold text-fg-muted">Material realmente usado</label>
            <textarea
              id={`mu-${id}`}
              value={used}
              onChange={(e) => setUsed(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-base text-fg outline-none focus-visible:border-brand sm:text-sm"
              placeholder="Preencha ao concluir o serviço"
            />
          </div>
          <button type="button" onClick={salvarMateriais} disabled={!!pending || readOnly} className={primary}>
            {pending === "mat" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
            Salvar materiais
          </button>
          {msg ? <p className="text-sm font-medium text-emerald-700">{msg}</p> : null}
        </div>
      ) : null}

      {erro ? <p role="alert" className="border-t border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:px-5">{erro}</p> : null}
    </article>
  );
}
