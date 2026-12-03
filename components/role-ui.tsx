// Peças visuais das áreas por perfil (portal do cliente e área do técnico): topo com foto de fundo,
// faixa do modo visualização, selo de status, título de seção e estado vazio — todos com ícone.
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, CheckCircle2, Clock, Car, Wrench, XCircle, Eye } from "lucide-react";

export function RoleHero({
  image,
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  image: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[hsl(187_70%_14%/0.94)] via-[hsl(187_70%_20%/0.86)] to-[hsl(187_70%_26%/0.62)]" />
      <div className="mx-auto max-w-3xl px-4 pb-8 pt-8 sm:pb-10 sm:pt-12">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h1>
        {subtitle ? <p className="mt-1.5 text-base text-white/85">{subtitle}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

export function HeroStat({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-2xl bg-white/15 p-3 ring-1 ring-white/20 backdrop-blur sm:flex-row sm:items-center sm:gap-3 sm:px-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand sm:h-10 sm:w-10">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="whitespace-nowrap font-display text-base font-bold leading-none text-white sm:text-xl">{value}</p>
        <p className="mt-1 text-xs leading-tight text-white/85">{label}</p>
      </div>
    </div>
  );
}

export function PreviewBanner({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" className="mx-auto -mt-5 max-w-3xl px-4">
      <div className="flex items-start gap-3 rounded-2xl border border-brand/30 bg-surface p-4 text-sm text-fg shadow-lg shadow-brand/10">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <Eye className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="leading-relaxed">{children}</p>
          <Link href="/areas" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar à central de áreas
          </Link>
        </div>
      </div>
    </div>
  );
}

const STATUS: Record<string, { label: string; cls: string; icon: LucideIcon }> = {
  aberta: { label: "Aguardando agendamento", cls: "bg-slate-100 text-slate-700 ring-slate-200", icon: Clock },
  a_caminho: { label: "Técnico a caminho", cls: "bg-amber-50 text-amber-800 ring-amber-200", icon: Car },
  em_andamento: { label: "Em atendimento", cls: "bg-sky-50 text-sky-800 ring-sky-200", icon: Wrench },
  concluida: { label: "Concluída", cls: "bg-emerald-50 text-emerald-800 ring-emerald-200", icon: CheckCircle2 },
  cancelada: { label: "Cancelada", cls: "bg-red-50 text-red-700 ring-red-200", icon: XCircle },
};

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status, cls: "bg-slate-100 text-slate-700 ring-slate-200", icon: Clock };
  const Icon = s.icon;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${s.cls}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function SectionHeading({ icon: Icon, title, count }: { icon: LucideIcon; title: string; count?: number }) {
  return (
    <div className="mb-3 mt-10 flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <h2 className="font-display text-lg font-bold text-fg">{title}</h2>
      {count != null ? <span className="ml-auto rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-fg-muted">{count}</span> : null}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, hint }: { icon: LucideIcon; title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-10 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-3 font-semibold text-fg">{title}</p>
      {hint ? <p className="mt-1 max-w-xs text-sm text-fg-muted">{hint}</p> : null}
    </div>
  );
}

export const brl = (n: number | null | undefined) =>
  (Number(n ?? 0)).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const TYPE_LABEL: Record<string, string> = {
  preventiva: "Preventiva",
  corretiva: "Corretiva",
  higienizacao_ac: "Higienização de AC",
  instalacao: "Instalação",
  venda_peca: "Venda de peça",
};
