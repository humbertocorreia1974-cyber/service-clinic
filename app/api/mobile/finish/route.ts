// jgnext:admin-data — volta do login do site para o app nativo. Pede confirmação explícita do dono antes de entregar o acesso
// (impede que um link malicioso leve o acesso para outro aparelho sem o dono perceber).
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { safeAppRedirect, signMobileToken } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

const ADMIN = /^(admin|administrador|dono|owner|superadmin|super_admin|gerente)$/i;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const page = (body: string) => new NextResponse(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Entrar no aplicativo</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#f4f6f9;color:#14202e}main{max-width:380px;padding:28px}p{color:#4a586a;line-height:1.5}button{width:100%;min-height:50px;border:0;border-radius:12px;font-size:16px;font-weight:700;margin-top:10px;cursor:pointer}.ok{background:#14202e;color:#fff}.no{background:transparent;color:#4a586a;border:1px solid #d3dae4}</style></head><body><main>${body}</main></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

// Qualquer conta do site pode usar o app (cliente, técnico, equipe). O painel de dados continua só para o dono (trava no admin-data).
async function owner() {
  const session: any = await getServerSession(authOptions as any);
  const email = session?.user?.email as string | undefined;
  if (!email) return { email: null, ok: false };
  const me = await (prisma as any).user.findUnique({ where: { email }, select: { id: true } }).catch(() => null);
  return { email, ok: !!me };
}
void ADMIN;

export async function GET() {
  const redirectTo = safeAppRedirect(cookies().get('jgx_mobile_redirect')?.value || null);
  if (!redirectTo) return page('<h1>Sessão expirada</h1><p>Volte ao aplicativo e toque em entrar de novo.</p>');
  const o = await owner();
  if (!o.email) return NextResponse.redirect(new URL('/login?callbackUrl=%2Fapi%2Fmobile%2Ffinish', process.env.NEXTAUTH_URL || 'http://localhost'));
  if (!o.ok) return page(`<h1>Conta não encontrada</h1><p>A conta <b>${esc(o.email)}</b> não tem cadastro neste aplicativo.</p>`);
  return page(`<h1>Entrar no aplicativo</h1><p>Você vai liberar o aplicativo deste celular para a conta <b>${esc(o.email)}</b>. O acesso vale 30 dias.</p>
<form method="post"><button class="ok" type="submit">Liberar e voltar ao aplicativo</button></form>
<form method="get" action="/"><button class="no" type="submit">Cancelar</button></form>`);
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin && host && new URL(origin).host !== host) return page('<h1>Pedido recusado</h1>');
  const redirectTo = safeAppRedirect(cookies().get('jgx_mobile_redirect')?.value || null);
  if (!redirectTo) return page('<h1>Sessão expirada</h1><p>Volte ao aplicativo e toque em entrar de novo.</p>');
  const o = await owner();
  if (!o.email || !o.ok) return page('<h1>Acesso restrito</h1>');
  const token = signMobileToken(o.email);
  const sep = redirectTo.includes('?') ? '&' : '?';
  const res = NextResponse.redirect(redirectTo + sep + 'token=' + encodeURIComponent(token), 303);
  res.cookies.set('jgx_mobile_redirect', '', { path: '/api/mobile', maxAge: 0 });
  return res;
}
