import Link from "next/link";
import { prisma } from "@/lib/prisma";

function formatBRL(v: unknown) {
  const n = typeof v === "number" ? v : Number(v ?? 0);
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join("");
}

export async function ProdutosRelacionados({
  partId,
  category,
}: {
  partId: string;
  category: string;
}) {
  const parts = await prisma.part.findMany({
    where: {
      id: { not: partId },
      category,
      active: true,
      publicVisible: true,
      stockQty: { gt: 0 },
    },
    orderBy: { name: "asc" },
    take: 4,
    select: {
      id: true,
      name: true,
      sku: true,
      salePrice: true,
      imageUrl: true,
      images: true,
      category: true,
    },
  });

  if (parts.length === 0) return null;

  return (
    <section aria-labelledby="relacionados-titulo" className="mt-16 border-t border-border pt-8">
      <h2
        id="relacionados-titulo"
        className="font-display text-xl font-semibold text-fg"
      >
        Quem viu este produto também viu
      </h2>

      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {parts.map((p) => {
          const image = [p.imageUrl, ...p.images].find(
            (u): u is string => typeof u === "string" && u.length > 0
          );
          return (
            <li key={p.id}>
              <Link
                href={`/pecas/${p.id}`}
                className="group block h-full overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/40"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-surface-2">
                  {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface-2">
                      <span className="font-display text-2xl font-bold text-fg-muted">
                        {initials(p.name)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-sm font-medium text-fg">
                    {p.name}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-accent">
                    {formatBRL(p.salePrice)}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
