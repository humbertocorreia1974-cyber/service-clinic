"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Galeria estilo Mercado Livre: miniaturas à esquerda (embaixo no celular),
// imagem principal grande, setas e zoom ao passar o mouse. Sem fotos, mostra o
// selo da categoria (fallback) — nada de imagem inventada.
export function Gallery({ images, name, fallback }: { images: string[]; name: string; fallback: ReactNode }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const has = images.length > 0;
  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);

  if (!has) {
    return <div className="flex h-72 items-center justify-center rounded-2xl border border-border sm:h-96">{fallback}</div>;
  }
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto sm:max-h-96 sm:flex-col sm:overflow-y-auto" role="tablist" aria-label="Fotos do produto">
          {images.map((u, n) => (
            <button
              key={u + n}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={`Ver foto ${n + 1} de ${images.length}`}
              onMouseEnter={() => setI(n)}
              onClick={() => setI(n)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-surface ${n === i ? "border-brand" : "border-border"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
      <div
        className="relative h-72 flex-1 overflow-hidden rounded-2xl border border-border bg-white sm:h-96"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[i]}
          alt={`${name} — foto ${i + 1}`}
          className="h-full w-full object-contain transition-transform duration-150"
          style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        {images.length > 1 ? (
          <>
            <button type="button" aria-label="Foto anterior" onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-bg/90 p-2 shadow">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Próxima foto" onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-bg/90 p-2 shadow">
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="absolute bottom-2 right-3 rounded-full bg-bg/90 px-2 py-0.5 text-xs text-fg-muted">{i + 1}/{images.length}</span>
          </>
        ) : null}
      </div>
    </div>
  );
}
