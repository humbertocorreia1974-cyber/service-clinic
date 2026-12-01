import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardTitle, CardBody } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata = { title: "Painel · Service Clinic" };

const ATALHOS_ADMIN = [
  { href: "/dashboard/negocio", label: "Painel de Negócio" },
  { href: "/ordens-servico", label: "Ordens de Serviço" },
  { href: "/ordens-servico/agenda", label: "Agenda da Semana" },
  { href: "/contratos", label: "Contratos" },
  { href: "/clientes", label: "Clientes" },
  { href: "/tecnicos", label: "Técnicos" },
  { href: "/leads", label: "Leads e Orçamentos" },
  { href: "/pecas/estoque", label: "Estoque de Peças" },
  { href: "/pecas/pedidos", label: "Pedidos da Loja" },
  { href: "/financeiro", label: "Financeiro" },
];

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const role = session.user.role;
  // 🩹 2026-09-30: cliente e técnico têm área própria — o dashboard genérico
  // (atalhos administrativos) é só pra quem administra a operação.
  if (role === "cliente") redirect("/portal");
  if (role === "tecnico") redirect("/tecnico");

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const atalhos = role === "admin" ? [...ATALHOS_ADMIN, { href: "/usuarios", label: "Usuários" }] : ATALHOS_ADMIN;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Olá, {user?.name ?? user?.email}</h1>
      <p className="mt-1 text-sm text-fg-muted">Bem-vindo de volta ao Service Clinic.</p>
      <Link href="/areas" className="mt-6 flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-brand/40 bg-brand/5 px-5 py-4 transition-colors hover:bg-brand/10">
        <span>
          <span className="block font-display text-base font-semibold text-fg">Central de áreas</span>
          <span className="block text-sm text-fg-muted">Cliente, loja, técnica, econômica, vendas, controle e administrativa — todas as telas num só lugar.</span>
        </span>
        <span aria-hidden className="text-brand">→</span>
      </Link>
      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-fg-muted">Acessos rápidos</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {atalhos.map((a) => (
          <Link key={a.href} href={a.href}>
            <Card className="h-full transition-transform hover:-translate-y-1">
              <CardTitle className="text-base">{a.label}</CardTitle>
              <CardBody>Abrir {a.label.toLowerCase()}</CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
