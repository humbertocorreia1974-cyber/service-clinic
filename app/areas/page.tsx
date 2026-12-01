import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AreasHub } from "@/components/areas-hub";
import { STAFF_ROLES } from "@/lib/areas";

export const dynamic = "force-dynamic";
export const metadata = { title: "Central de áreas · Service Clinic" };

const ROLE_LABEL: Record<string, string> = {
  admin: "Administrador", gerente: "Gerente", atendente: "Atendente", comercial: "Comercial", vendas: "Vendas",
  compras: "Compras", financeiro: "Financeiro", engenheiro: "Engenheiro", tecnico: "Técnico", cliente: "Cliente",
};

export default async function AreasPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?next=/areas");
  const role = (session.user as { role?: string }).role ?? "";
  const isStaff = STAFF_ROLES.includes(role);

  let clients: { id: string; nomeFantasia: string }[] = [];
  let techs: { id: string; name: string }[] = [];
  if (isStaff) {
    try {
      [clients, techs] = await Promise.all([
        prisma.client.findMany({ where: { active: true }, select: { id: true, nomeFantasia: true }, orderBy: { nomeFantasia: "asc" }, take: 12 }),
        prisma.technician.findMany({ where: { active: true }, select: { id: true, name: true }, orderBy: { name: "asc" }, take: 12 }),
      ]);
    } catch { /* sem banco: a central continua funcionando sem os seletores */ }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-fg">Central de áreas</h1>
        <p className="mt-1 text-fg-muted">
          Todas as telas do Service Clinic, organizadas por área. Você está como <strong className="text-fg">{ROLE_LABEL[role] ?? role}</strong>
          {" "}— cada perfil enxerga só o que pode usar.
        </p>
      </header>

      {isStaff && (clients.length > 0 || techs.length > 0) && (
        <section aria-labelledby="ver-como" className="mb-10 rounded-2xl border border-brand/30 bg-brand/5 p-5">
          <h2 id="ver-como" className="font-display text-lg font-semibold text-fg">Visualizar como…</h2>
          <p className="mt-1 text-sm text-fg-muted">
            Veja exatamente o que um cliente ou um técnico enxerga, sem precisar trocar de conta.
          </p>
          {clients.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-fg">Portal do cliente</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {clients.map((c) => (
                  <Link key={c.id} href={`/portal?cliente=${c.id}`} className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-surface px-4 text-sm text-fg hover:border-brand/50">
                    {c.nomeFantasia}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {techs.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-fg">Área do técnico</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {techs.map((t) => (
                  <Link key={t.id} href={`/tecnico?tecnico=${t.id}`} className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-surface px-4 text-sm text-fg hover:border-brand/50">
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <AreasHub role={role} />
    </main>
  );
}
