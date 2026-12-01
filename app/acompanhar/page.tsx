import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { AcompanharAjuda } from "@/components/acompanhar-ajuda";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acompanhe sua ordem de serviço | Service Clinic",
  robots: { index: false },
};

const TYPE_LABELS: Record<string, string> = {
  preventiva: "Manutenção preventiva",
  corretiva: "Manutenção corretiva",
  higienizacao_ac: "Higienização",
  instalacao: "Instalação",
  venda_peca: "Venda de peça",
};

function typeLabel(type: string): string {
  return TYPE_LABELS[type] ?? type;
}

function formatDateTime(d: Date | null | undefined): string {
  if (!d) return "";
  return new Date(d).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(d: Date | null | undefined): string {
  if (!d) return "";
  return new Date(d).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

type TimelineStep = {
  key: "registrada" | "atendimento" | "concluida";
  label: string;
  detail: string;
  state: "done" | "current" | "future";
};

function buildTimeline(order: {
  status: string;
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
}): TimelineStep[] {
  const { status, createdAt, startedAt, finishedAt } = order;

  const registradaDone = true;
  const atendimentoDone =
    status === "em_andamento" || status === "concluida" || !!startedAt || !!finishedAt;
  const concluidaDone = status === "concluida" || !!finishedAt;

  const steps: TimelineStep[] = [
    {
      key: "registrada",
      label: "Ordem registrada",
      detail: formatDateTime(createdAt),
      state: "done",
    },
    {
      key: "atendimento",
      label: "Em atendimento",
      detail: startedAt
        ? formatDateTime(startedAt)
        : status === "em_andamento"
        ? "em andamento"
        : "",
      state: atendimentoDone ? (concluidaDone ? "done" : "current") : "future",
    },
    {
      key: "concluida",
      label: "Concluída",
      detail: finishedAt ? formatDateTime(finishedAt) : "",
      state: concluidaDone ? "current" : "future",
    },
  ];

  // Se concluída, a última etapa é a "atual" (destacada) e as anteriores ficam done.
  if (concluidaDone) {
    steps[0].state = "done";
    steps[1].state = "done";
    steps[2].state = "current";
  } else if (!atendimentoDone) {
    steps[0].state = "current";
    steps[1].state = "future";
    steps[2].state = "future";
  } else {
    steps[0].state = "done";
    steps[1].state = "current";
    steps[2].state = "future";
  }

  // registradaDone é sempre true; mantido por clareza.
  void registradaDone;

  return steps;
}

export default async function AcompanharPage({
  searchParams,
}: {
  searchParams: { codigo?: string | string[] };
}) {
  const raw = searchParams?.codigo;
  const rawStr = Array.isArray(raw) ? raw[0] : raw;
  const codigo = (rawStr ?? "").trim().toUpperCase().slice(0, 40);

  let rateLimited = false;
  let notFound = false;
  let order:
    | {
        code: string;
        type: string;
        status: string;
        scheduledAt: Date | null;
        startedAt: Date | null;
        finishedAt: Date | null;
        city: string;
        createdAt: Date;
        equipment: { category: string; brand: string; model: string } | null;
      }
    | null = null;

  if (codigo.length > 0) {
    const h = headers();
    const xff = h.get("x-forwarded-for") ?? "";
    const ip = xff.split(",")[0]?.trim() || "desconhecido";

    const allowed = checkRateLimit(`acompanhar:${ip}`, 15, 10 * 60 * 1000);
    if (!allowed) {
      rateLimited = true;
    } else {
      const found = await prisma.serviceOrder.findUnique({
        where: { code: codigo },
        select: {
          code: true,
          type: true,
          status: true,
          scheduledAt: true,
          startedAt: true,
          finishedAt: true,
          city: true,
          createdAt: true,
          equipment: {
            select: { category: true, brand: true, model: true },
          },
        },
      });

      if (!found) {
        notFound = true;
      } else {
        order = found;
      }
    }
  }

  const timeline = order && order.status !== "cancelada" ? buildTimeline(order) : [];
  const showScheduled =
    order &&
    order.status !== "cancelada" &&
    order.status !== "concluida" &&
    !!order.scheduledAt;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <a
          href="/"
          aria-label="Service Clinic — página inicial"
          className="inline-flex items-center gap-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-lg font-bold tracking-tight text-fg">
            Service Clinic
          </span>
        </a>
      </header>

      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-2xl font-bold text-fg sm:text-3xl">
          Acompanhe sua ordem de serviço
        </h1>
        <p className="mt-2 text-sm text-fg-muted">
          Informe o código que você recebeu por e-mail ou WhatsApp para ver o
          andamento do atendimento.
        </p>

        <form method="GET" action="/acompanhar" className="mt-6">
          <label htmlFor="codigo" className="block text-sm font-medium text-fg">
            Código da ordem de serviço
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="codigo"
              name="codigo"
              type="text"
              inputMode="text"
              autoComplete="off"
              maxLength={40}
              defaultValue={codigo}
              placeholder="Ex.: OS-2026-0001"
              className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-brand-fg transition-colors hover:bg-brand/90 focus:outline-none focus:ring-2 focus:ring-brand/40"
            >
              Consultar
            </button>
          </div>
        </form>

        {rateLimited ? (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-border bg-surface p-4 text-sm text-fg"
          >
            Muitas consultas. Tente novamente em alguns minutos.
          </div>
        ) : null}

        {!rateLimited && notFound ? (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-border bg-surface p-4 text-sm text-fg"
          >
            Não encontramos uma ordem com esse código. Confira o código recebido
            por e-mail/WhatsApp.
          </div>
        ) : null}

        {!rateLimited && order ? (
          <section
            aria-labelledby="os-titulo"
            className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-fg-muted">Ordem de serviço</p>
                <h2
                  id="os-titulo"
                  className="font-display text-xl font-bold text-fg"
                >
                  {order.code}
                </h2>
              </div>
              <span className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                {typeLabel(order.type)}
              </span>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              {order.equipment ? (
                <div>
                  <dt className="text-fg-muted">Equipamento</dt>
                  <dd className="text-fg">
                    {[order.equipment.brand, order.equipment.model]
                      .filter(Boolean)
                      .join(" ")}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-fg-muted">Cidade</dt>
                <dd className="text-fg">{order.city}</dd>
              </div>
            </dl>

            {order.status === "cancelada" ? (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-border bg-surface-2 p-4 text-sm text-fg"
              >
                Esta ordem foi cancelada. Entre em contato para saber mais.
              </div>
            ) : (
              <>
                {showScheduled ? (
                  <p className="mt-5 rounded-lg border border-border bg-surface-2 p-3 text-sm text-fg">
                    Visita agendada para{" "}
                    <strong className="font-semibold">
                      {formatDateTime(order.scheduledAt)}
                    </strong>
                    .
                  </p>
                ) : null}

                <ol className="mt-6 space-y-0" aria-label="Linha do tempo da ordem de serviço">
                  {timeline.map((step, idx) => {
                    const isLast = idx === timeline.length - 1;
                    const dotClass =
                      step.state === "current"
                        ? "bg-brand text-brand-fg"
                        : step.state === "done"
                        ? "bg-brand/15 text-brand"
                        : "bg-surface-2 text-fg-muted";
                    const labelClass =
                      step.state === "future" ? "text-fg-muted" : "text-fg";
                    return (
                      <li key={step.key} className="relative flex gap-4 pb-6 last:pb-0">
                        {!isLast ? (
                          <span
                            aria-hidden="true"
                            className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-border"
                          />
                        ) : null}
                        <span
                          aria-hidden="true"
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${dotClass}`}
                        >
                          {step.state === "done" ? "✓" : idx + 1}
                        </span>
                        <div className="pt-1">
                          <p className={`text-sm font-semibold ${labelClass}`}>
                            {step.label}
                          </p>
                          {step.detail ? (
                            <p className="mt-0.5 text-xs text-fg-muted">
                              {step.detail}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
          </section>
        ) : null}

        <div className="mt-8">
          <AcompanharAjuda />
        </div>

        <footer className="mt-8 border-t border-border pt-6 text-sm text-fg-muted">
          <p>
            Precisa de ajuda?{" "}
            <Link href="/contato" className="font-medium text-brand hover:underline">
              Falar com a equipe
            </Link>
            .
          </p>
          <p className="mt-2 text-xs">
            Por privacidade, esta página mostra apenas o andamento do serviço.
            Dados pessoais, valores e detalhes técnicos não são exibidos aqui.
          </p>
        </footer>
      </div>
    </main>
  );
}
