'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpCircle } from "lucide-react";

/** Atalho fixo "Como usar a plataforma" (gerado pelo JGNEXT). No celular vira um botão redondo só com ícone
 *  para não cobrir o conteúdo nem os outros atalhos flutuantes. */
export default function GuidePill() {
  const path = usePathname() || "/";
  if (path.startsWith("/primeiros-passos")) return null;
  return (
    <Link
      href="/primeiros-passos"
      aria-label="Como usar a plataforma"
      className="fixed bottom-24 right-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-border bg-surface text-sm font-semibold text-fg shadow-lg transition-colors hover:bg-brand hover:text-brand-fg sm:bottom-28 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
    >
      <HelpCircle className="h-5 w-5 text-brand sm:h-4 sm:w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Como usar a plataforma</span>
    </Link>
  );
}
