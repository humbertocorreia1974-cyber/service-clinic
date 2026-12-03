'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, Check, QrCode } from 'lucide-react';

// Carrega "qrcode-generator" (Kazuhiko Arase, MIT) via CDN em vez de instalar
// no node_modules compartilhado da plataforma — mesmo padrão já usado em
// components/map-view.tsx pro Leaflet. unpkg.com já está liberado no CSP
// (next.config.js). O pacote "qrcode" (npm) não publica bundle pro browser;
// "qrcode-generator" expõe `window.qrcode` com `renderTo2dContext`.
const QRCODE_JS = 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js';

let qrLoadPromise: Promise<any> | null = null;

function loadQrLib(): Promise<any> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if ((window as any).qrcode) return Promise.resolve((window as any).qrcode);
  if (qrLoadPromise) return qrLoadPromise;

  qrLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${QRCODE_JS}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve((window as any).qrcode));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.src = QRCODE_JS;
    script.async = true;
    script.onload = () => resolve((window as any).qrcode);
    script.onerror = reject;
    document.body.appendChild(script);
  });

  return qrLoadPromise;
}

const CELL_SIZE = 5;

export function PixQrCode({ payload, amountLabel }: { payload: string; amountLabel: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadQrLib()
      .then((qrcodeLib) => {
        if (cancelled || !qrcodeLib || !canvasRef.current) return;
        // typeNumber 0 = menor versão que cabe o payload; nível M é o padrão pra Pix.
        const qr = qrcodeLib(0, 'M');
        qr.addData(payload);
        qr.make();
        const moduleCount = qr.getModuleCount();
        const canvas = canvasRef.current;
        canvas.width = moduleCount * CELL_SIZE;
        canvas.height = moduleCount * CELL_SIZE;
        const ctx = canvas.getContext('2d');
        if (!ctx) { setFailed(true); return; }
        qr.renderTo2dContext(ctx, CELL_SIZE);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [payload]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      // clipboard pode falhar sem permissão — o código continua visível abaixo
    }
  }

  return (
    <div className="mt-3 flex w-full min-w-0 flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-start">
      {!failed ? (
        <canvas ref={canvasRef} className="h-44 w-44 shrink-0 rounded-xl bg-white p-2 ring-1 ring-border" aria-label="QR Code Pix" />
      ) : (
        <div className="flex h-44 w-44 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-3 text-center text-xs text-fg-muted">
          <QrCode className="h-8 w-8" aria-hidden="true" />
          Use o código copia e cola abaixo.
        </div>
      )}
      <div className="w-full min-w-0 flex-1 text-center sm:text-left">
        <p className="font-display text-base font-bold text-fg">Pix · {amountLabel}</p>
        <p className="mt-1 text-sm text-fg-muted">Escaneie o QR Code ou copie o código e cole no app do seu banco.</p>
        <button
          type="button"
          onClick={copiar}
          className={`mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white shadow-md transition hover:brightness-110 ${copiado ? 'bg-emerald-600' : 'bg-brand shadow-brand/25'}`}
        >
          {copiado ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copiado ? 'Código copiado!' : 'Copiar código Pix'}
        </button>
        <p className="mt-2 w-full break-all rounded-lg bg-bg px-3 py-2 text-left font-mono text-[11px] leading-snug text-fg-muted line-clamp-2" title={payload}>
          {payload}
        </p>
      </div>
    </div>
  );
}
