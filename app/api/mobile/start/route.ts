// jgnext:admin-data — início do login do app nativo pelo navegador do celular (Google ou outro provedor do site).
// Guarda para onde voltar (só o próprio app) e envia ao login do site; a volta passa por /api/mobile/finish.
import { NextResponse } from 'next/server';
import { safeAppRedirect } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

const page = (body: string) => new NextResponse(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Entrar</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#f4f6f9;color:#14202e}main{max-width:360px;padding:28px;text-align:center}p{color:#4a586a}</style></head><body><main>${body}</main></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

export async function GET(req: Request) {
  const url = new URL(req.url);
  const redirectTo = safeAppRedirect(url.searchParams.get('redirect'));
  if (!redirectTo) return page('<h1>Link inválido</h1><p>Abra o login pelo aplicativo.</p>');
  const provider = /^[a-z0-9-]{2,30}$/.test(url.searchParams.get('provider') || '') ? url.searchParams.get('provider') : 'google';
  const res = page(`<h1>Abrindo o login…</h1><p>Aguarde um instante.</p>
<form id="f" method="post" action="/api/auth/signin/${provider}"><input type="hidden" name="csrfToken" id="c"><input type="hidden" name="callbackUrl" value="/api/mobile/finish"><noscript><button>Continuar</button></noscript></form>
<script>fetch('/api/auth/csrf').then(function(r){return r.json()}).then(function(d){document.getElementById('c').value=d.csrfToken;document.getElementById('f').submit()}).catch(function(){document.body.innerHTML='<main><h1>Sem conexão</h1><p>Tente de novo pelo aplicativo.</p></main>'})</script>`);
  res.cookies.set('jgx_mobile_redirect', redirectTo, { httpOnly: true, secure: true, sameSite: 'lax', path: '/api/mobile', maxAge: 600 });
  return res;
}
