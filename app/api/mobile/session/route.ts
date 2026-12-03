// jgnext:admin-data — o app nativo troca o acesso assinado (Bearer) por uma sessão normal do site (cookie do NextAuth).
// Assim TODAS as APIs que o site já tem (com as mesmas regras de perfil) funcionam no app, sem duplicar código.
// Só emite sessão para quem já passou pelo login do site (o acesso assinado só nasce depois dele) e o papel vem do banco.
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { encode } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';
import { verifyMobileToken } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

export async function POST() {
  const auth = headers().get('authorization') || '';
  const email = /^Bearer\s+/i.test(auth) ? verifyMobileToken(auth.replace(/^Bearer\s+/i, '').trim()) : null;
  if (!email) return NextResponse.json({ error: 'Acesso vencido. Entre de novo.' }, { status: 401 });
  const user: any = await (prisma as any).user.findUnique({ where: { email }, select: { id: true, name: true, email: true, role: true } }).catch(() => null);
  if (!user) return NextResponse.json({ error: 'Conta não encontrada.' }, { status: 401 });
  const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
  if (!secret) return NextResponse.json({ error: 'Servidor sem configuração de login.' }, { status: 500 });
  const maxAge = 30 * 24 * 60 * 60;
  const jwt = await encode({ token: { name: user.name, email: user.email, sub: user.id, id: user.id, role: user.role } as any, secret, maxAge });
  const secure = String(process.env.NEXTAUTH_URL || 'https://').startsWith('https');
  const res = NextResponse.json({ ok: true, id: user.id, name: user.name, email: user.email, role: user.role }, { headers: { 'cache-control': 'no-store' } });
  res.cookies.set((secure ? '__Secure-' : '') + 'next-auth.session-token', jwt, { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge });
  return res;
}
