// jgnext:admin-data — troca o login por e-mail e senha (cookie) do app nativo por um acesso assinado de 30 dias.
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { guard } from '@/lib/admin-data';
import { signMobileToken } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

export async function GET() {
  const g = await guard(null);
  if ('error' in g) return g.error;
  const session: any = await getServerSession(authOptions as any);
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Faça login para continuar.' }, { status: 401 });
  return NextResponse.json({ token: signMobileToken(email) }, { headers: { 'cache-control': 'no-store' } });
}
