import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CalendarDays, CalendarRange, CalendarClock, Sun, Sunset, MapPin, ClipboardList, Wrench, CheckCircle2, HardHat } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { RoleHero, HeroStat, PreviewBanner, EmptyState } from "@/components/role-ui";
import { TecnicoServiceOrderRow } from "./service-order-row";

export const dynamic = "force-dynamic";
export const metadata = { title: "Minhas Ordens de Serviço · Service Clinic" };

const STAFF_PREVIEW = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];

function rangeFor(periodo: string, turno: string | null) {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);

  if (periodo === "semana") {
    end.setDate(end.getDate() + 7);
  } else if (periodo === "mes") {
    end.setMonth(end.getMonth() + 1);
  } else {
    end.setDate(end.getDate() + 1);
    if (turno === "manha") {
      end.setHours(12, 0, 0, 0);
    } else if (turno === "tarde") {
      start.setHours(12, 0, 0, 0);
    }
  }
  return { start, end };
}

function chipCls(active: boolean, tone: "brand" | "accent" = "brand") {
  const on = tone === "accent" ? "border-accent bg-accent text-white shadow-md shadow-accent/25" : "border-brand bg-brand text-white shadow-md shadow-brand/25";
  return `inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${active ? on : "border-border bg-surface text-fg-muted hover:border-brand/50 hover:text-fg"}`;
}

export default async function TecnicoPage({
  searchParams,
}: {
  searchParams: { periodo?: string; turno?: string; regiao?: string; tecnico?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?next=/tecnico");

  const preview = !!searchParams.tecnico && STAFF_PREVIEW.includes(session.user.role ?? "");
  const found = preview
    ? await prisma.technician.findUnique({ where: { id: searchParams.tecnico! } })
    : await prisma.technician.findUnique({ where: { userId: session.user.id } });
  if (!found) redirect("/dashboard");
  // Cópia já não-nula: o fechamento link() abaixo não herda o estreitamento de tipo de `found`.
  const technician = found;

  const periodo = ["hoje", "semana", "mes"].includes(searchParams.periodo ?? "") ? searchParams.periodo! : "hoje";
  const turno = searchParams.turno === "manha" || searchParams.turno === "tarde" ? searchParams.turno : null;
  const regiao = searchParams.regiao || null;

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

  const technicianId = technician.id;
  function link(params: Record<string, string>) {
    const sp = new URLSearchParams({ periodo, ...(turno ? { turno } : {}), ...(regiao ? { regiao } : {}), ...(preview ? { tecnico: technicianId } : {}), ...params });
    return `/tecnico?${sp.toString()}`;
  }

  const pendentes = orders.filter((o) => o.status !== "concluida").length;
  const emAtendimento = orders.filter((o) => o.status === "em_andamento" || o.status === "a_caminho").length;
  const concluidas = orders.length - pendentes;
  const periodoLabel = periodo === "semana" ? "nos próximos 7 dias" : periodo === "mes" ? "neste mês" : "hoje";

  return (
    <div className="pb-36">
      <RoleHero
        image="/photos/technician-hands-tools.png"
        icon={HardHat}
        eyebrow="Área do técnico"
        title="Minhas ordens de serviço"
        subtitle={`${technician.name} · ${pendentes === 1 ? "1 atendimento pendente" : `${pendentes} atendimentos pendentes`} ${periodoLabel}`}
      >
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <HeroStat icon={ClipboardList} value={String(pendentes)} label="Pendentes" />
          <HeroStat icon={Wrench} value={String(emAtendimento)} label="Em curso" />
          <HeroStat icon={CheckCircle2} value={String(concluidas)} label="Concluídas" />
        </div>
      </RoleHero>

      {preview ? (
        <PreviewBanner>
          <strong>Modo visualização:</strong> você está vendo a área do técnico <strong>{technician.name}</strong>, como ele enxerga. As ações ficam com ele.
        </PreviewBanner>
      ) : null}

      <div className="mx-auto max-w-3xl px-4">
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1">
          {[
            { key: "hoje", label: "Hoje", icon: CalendarClock },
            { key: "semana", label: "Semana", icon: CalendarRange },
            { key: "mes", label: "Mês", icon: CalendarDays },
          ].map((p) => (
            <Link key={p.key} href={link({ periodo: p.key, ...(p.key !== "hoje" ? { turno: "" } : {}) })} className={chipCls(periodo === p.key)}>
              <p.icon className="h-4 w-4" aria-hidden="true" />
              {p.label}
            </Link>
          ))}
          {periodo === "hoje" ? (
            <>
              <Link href={link({ turno: turno === "manha" ? "" : "manha" })} className={chipCls(turno === "manha")}>
                <Sun className="h-4 w-4" aria-hidden="true" />
                Manhã
              </Link>
              <Link href={link({ turno: turno === "tarde" ? "" : "tarde" })} className={chipCls(turno === "tarde")}>
                <Sunset className="h-4 w-4" aria-hidden="true" />
                Tarde
              </Link>
            </>
          ) : null}
          {technician.cities.map((c) => (
            <Link key={c} href={link({ regiao: regiao === c ? "" : c })} className={chipCls(regiao === c, "accent")}>
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {c}
            </Link>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {orders.length === 0 ? (
            <EmptyState icon={CalendarDays} title="Nenhuma OS neste filtro" hint="Troque o período, o turno ou a cidade para ver outros atendimentos." />
          ) : (
            orders.map((os) => (
              <TecnicoServiceOrderRow
                key={os.id}
                id={os.id}
                code={os.code}
                type={os.type}
                status={os.status}
                priority={os.priority ?? null}
                description={os.description ?? null}
                clientName={os.client.nomeFantasia}
                clientPhone={os.client.whatsapp || os.client.phone || null}
                address={`${os.client.addressStreet ?? ""} ${os.client.addressNumber ?? ""}`.trim()}
                city={os.city}
                latitude={os.client.latitude != null ? Number(os.client.latitude) : null}
                longitude={os.client.longitude != null ? Number(os.client.longitude) : null}
                scheduledAt={os.scheduledAt ? os.scheduledAt.toISOString() : null}
                totalValue={os.totalValue ? Number(os.totalValue) : null}
                materialsPlanned={os.materialsPlanned}
                materialsUsed={os.materialsUsed}
                hasCharge={os.invoiceItems.length > 0}
                readOnly={preview}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
