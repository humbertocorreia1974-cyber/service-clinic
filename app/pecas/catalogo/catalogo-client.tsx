"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORY_META } from "@/lib/part-categories";

type Review = { id: string; authorName: string; rating: number; comment: string | null; createdAt: string };
type Row = {
  id: string; sku: string; name: string; description: string | null; brand: string | null; category: string;
  salePrice: number; stockQty: number; imageUrl: string | null; images: string[]; publicVisible: boolean; reviews: Review[];
};

async function uploadMany(files: FileList): Promise<{ urls: string[]; error?: string }> {
  const urls: string[] = [];
  for (const f of Array.from(files).slice(0, 10)) {
    const fd = new FormData();
    fd.append("file", f);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const d = await res.json().catch(() => ({}));
    if (!res.ok || !d.url) return { urls, error: d?.error || "Falha ao enviar foto." };
    urls.push(d.url);
  }
  return { urls };
}

function PhotoStrip({ images, onChange }: { images: string[]; onChange: (v: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {images.map((u, n) => (
          <div key={u} className="relative h-20 w-20 overflow-hidden rounded-lg border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`Foto ${n + 1}`} className="h-full w-full object-cover" />
            {n === 0 ? <span className="absolute left-0 top-0 bg-brand px-1 text-[10px] text-white">Principal</span> : null}
            <div className="absolute bottom-0 flex w-full justify-between bg-black/60 text-white">
              <button type="button" aria-label="Tornar principal" className="px-1.5 py-1 text-xs" onClick={() => onChange([u, ...images.filter((x) => x !== u)])}>★</button>
              <button type="button" aria-label="Remover foto" className="px-1.5 py-1 text-xs" onClick={() => onChange(images.filter((x) => x !== u))}>✕</button>
            </div>
          </div>
        ))}
        {images.length < 10 ? (
          <label className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-lg border border-dashed border-border text-center text-xs text-fg-muted">
            {busy ? "Enviando…" : "+ Fotos"}
            <input
              type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" disabled={busy}
              onChange={async (e) => {
                if (!e.target.files?.length) return;
                setBusy(true); setErr("");
                const r = await uploadMany(e.target.files);
                if (r.error) setErr(r.error);
                onChange([...images, ...r.urls].slice(0, 10));
                setBusy(false); e.target.value = "";
              }}
            />
          </label>
        ) : null}
      </div>
      {err ? <p className="mt-1 text-xs text-red-500">{err}</p> : null}
    </div>
  );
}

function Fields({ v, set }: { v: any; set: (p: any) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div><label className="mb-1 block text-xs text-fg-muted">Nome</label><Input value={v.name} onChange={(e) => set({ name: e.target.value })} /></div>
      <div><label className="mb-1 block text-xs text-fg-muted">SKU</label><Input value={v.sku} disabled={!!v.id} onChange={(e) => set({ sku: e.target.value })} /></div>
      <div><label className="mb-1 block text-xs text-fg-muted">Preço (R$)</label><Input type="number" min={0} step="0.01" value={v.salePrice} onChange={(e) => set({ salePrice: e.target.value })} /></div>
      <div><label className="mb-1 block text-xs text-fg-muted">Marca</label><Input value={v.brand ?? ""} onChange={(e) => set({ brand: e.target.value })} /></div>
      <div>
        <label className="mb-1 block text-xs text-fg-muted">Categoria</label>
        <select className="h-10 w-full rounded-md border border-border bg-surface px-2 text-sm" value={v.category} onChange={(e) => set({ category: e.target.value })}>
          {Object.entries(CATEGORY_META).map(([k, m]) => <option key={k} value={k}>{m.label}</option>)}
        </select>
      </div>
      {!v.id ? <div><label className="mb-1 block text-xs text-fg-muted">Estoque inicial</label><Input type="number" min={0} value={v.stockQty ?? 0} onChange={(e) => set({ stockQty: e.target.value })} /></div> : null}
      <div className="sm:col-span-2"><label className="mb-1 block text-xs text-fg-muted">Descrição</label>
        <textarea className="min-h-[90px] w-full rounded-md border border-border bg-surface p-2 text-sm" value={v.description ?? ""} onChange={(e) => set({ description: e.target.value })} /></div>
      <div className="sm:col-span-2"><label className="mb-1 block text-xs text-fg-muted">Fotos</label><PhotoStrip images={v.images} onChange={(images) => set({ images })} /></div>
      <label className="flex items-center gap-2 text-sm text-fg-muted sm:col-span-2">
        <input type="checkbox" checked={v.publicVisible} onChange={(e) => set({ publicVisible: e.target.checked })} /> Visível na loja
      </label>
    </div>
  );
}

function PartEditor({ row }: { row: Row }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [v, setV] = useState<any>({ ...row, images: Array.from(new Set([row.imageUrl, ...row.images].filter(Boolean))) });
  const [msg, setMsg] = useState("");
  const [reviews, setReviews] = useState(row.reviews);

  async function save() {
    setMsg("Salvando…");
    const res = await fetch(`/api/pecas/${row.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: v.name, description: v.description, brand: v.brand, category: v.category, salePrice: Number(v.salePrice), images: v.images, publicVisible: v.publicVisible }),
    });
    const d = await res.json().catch(() => ({}));
    setMsg(res.ok ? "Salvo ✓" : d?.error || "Erro ao salvar.");
    if (res.ok) router.refresh();
  }
  async function delReview(id: string) {
    if (!confirm("Remover esta avaliação?")) return;
    const res = await fetch(`/api/pecas/${row.id}/reviews/${id}`, { method: "DELETE" });
    if (res.ok) setReviews((r) => r.filter((x) => x.id !== id));
  }
  return (
    <Card>
      <CardBody>
        <button type="button" className="flex w-full items-center gap-3 text-left" onClick={() => setOpen(!open)} aria-expanded={open}>
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {v.images[0] ? <img src={v.images[0]} alt="" className="h-full w-full object-cover" /> : null}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-fg">{row.name}</p>
            <p className="text-xs text-fg-muted">{row.sku} · R$ {row.salePrice.toFixed(2)} · {v.images.length} foto(s) · {reviews.length} avaliação(ões){row.publicVisible ? "" : " · oculto"}</p>
          </div>
          <span className="text-sm text-brand">{open ? "Fechar" : "Editar"}</span>
        </button>
        {open ? (
          <div className="mt-4 space-y-4 border-t border-border pt-4">
            <Fields v={v} set={(p) => setV((o: any) => ({ ...o, ...p }))} />
            <div className="flex items-center gap-3"><Button size="sm" onClick={save}>Salvar alterações</Button><span className="text-xs text-fg-muted" role="status">{msg}</span></div>
            <div>
              <h3 className="text-sm font-semibold text-fg">Avaliações ({reviews.length})</h3>
              {reviews.length === 0 ? <p className="mt-1 text-xs text-fg-muted">Nenhuma avaliação ainda.</p> : reviews.map((r) => (
                <div key={r.id} className="mt-2 flex items-start justify-between gap-3 rounded-lg border border-border p-2 text-sm">
                  <div><p className="font-medium text-fg">{r.authorName} · {"★".repeat(r.rating)}</p>{r.comment ? <p className="text-fg-muted">{r.comment}</p> : null}</div>
                  <button type="button" className="text-xs text-red-500" onClick={() => delReview(r.id)}>Remover</button>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </CardBody>
    </Card>
  );
}

export function CatalogoClient({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [v, setV] = useState<any>({ name: "", sku: "", salePrice: "", brand: "", category: "geral", description: "", images: [], publicVisible: true, stockQty: 0 });
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState("");

  async function create() {
    setMsg("Salvando…");
    const res = await fetch("/api/pecas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, salePrice: Number(v.salePrice), stockQty: Number(v.stockQty) || 0 }) });
    const d = await res.json().catch(() => ({}));
    if (res.ok) { setAdding(false); setMsg(""); setV({ ...v, name: "", sku: "", salePrice: "", images: [], description: "" }); router.refresh(); }
    else setMsg(d?.error || "Erro ao cadastrar.");
  }
  const list = initial.filter((p) => !q.trim() || (p.name + p.sku).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input placeholder="Buscar por nome ou SKU" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
        <Button size="sm" onClick={() => setAdding(!adding)}>{adding ? "Cancelar" : "+ Novo produto"}</Button>
      </div>
      {adding ? (
        <Card><CardBody className="space-y-4">
          <Fields v={v} set={(p) => setV((o: any) => ({ ...o, ...p }))} />
          <div className="flex items-center gap-3"><Button size="sm" onClick={create}>Cadastrar produto</Button><span className="text-xs text-red-500" role="status">{msg}</span></div>
        </CardBody></Card>
      ) : null}
      {list.length === 0 ? <Card><CardBody className="py-10 text-center text-fg-muted">Nenhum produto encontrado.</CardBody></Card> : list.map((p) => <PartEditor key={p.id} row={p} />)}
    </div>
  );
}
