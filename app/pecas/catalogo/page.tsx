import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CatalogoClient } from "./catalogo-client";

export const dynamic = "force-dynamic";
export const metadata = { title: "Catálogo da loja · Service Clinic" };

export default async function CatalogoPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?next=/pecas/catalogo");
  if (!["admin", "gerente"].includes(session.user.role ?? "")) redirect("/dashboard");

  const parts = await prisma.part.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: {
      id: true, sku: true, name: true, description: true, brand: true, category: true,
      salePrice: true, stockQty: true, imageUrl: true, images: true, publicVisible: true,
      reviews: { orderBy: { createdAt: "desc" }, select: { id: true, authorName: true, rating: true, comment: true, createdAt: true } },
    },
  });
  const rows = parts.map((p) => ({
    ...p,
    salePrice: Number(p.salePrice),
    reviews: p.reviews.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/pecas/estoque" className="text-sm text-fg-muted hover:text-brand transition-colors">← Estoque</Link>
      <h1 className="mt-2 font-display text-2xl font-bold text-fg">Catálogo da loja</h1>
      <p className="mb-6 text-sm text-fg-muted">
        Cadastre produtos, envie fotos (a primeira é a principal) e modere avaliações. Produtos sem foto mostram o selo da categoria.
      </p>
      <CatalogoClient initial={rows} />
    </div>
  );
}
