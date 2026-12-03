// jgnext:admin-data — troca o login por e-mail e senha (cookie) do app nativo por um acesso assinado de 30 dias.
// Vale para qualquer perfil (cliente, técnico, equipe); o que cada um pode ver continua decidido pelas APIs do site.
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { signMobileToken } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session: any = await getServerSession(authOptions as any);
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Faça login para continuar.' }, { status: 401 });
  return NextResponse.json({ token: signMobileToken(email), role: session.user.role ?? null, name: session.user.name ?? null }, { headers: { 'cache-control': 'no-store' } });
}
