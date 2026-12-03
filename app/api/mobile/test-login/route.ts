// Service Clinic — "Testar como" do app nativo: a equipe administrativa entra DE VERDADE numa conta de TESTE
// (cliente ou técnico) para testar o app com todas as ações liberadas. Só vale para contas de teste
// (e-mail terminando em .test ou -test.internal); conta real de cliente/técnico nunca pode ser assumida.
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { signMobileToken } from '@/lib/mobile-token';

export const dynamic = 'force-dynamic';

const ADMIN_ROLES = ['admin', 'gerente'];
const TEST_EMAIL = /(\.test|-test\.internal)$/i;
const noStore = { 'cache-control': 'no-store' };

async function staff() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role ?? '';
  return session?.user && ADMIN_ROLES.includes(role) ? session : null;
}

/** Lista as contas de teste de cliente e técnico que podem ser usadas no "Testar como". */
export async function GET() {
  if (!(await staff())) return NextResponse.json({ error: 'Só a administração pode testar como outra conta.' }, { status: 403, headers: noStore });
  const users = await prisma.user.findMany({
    where: { role: { in: ['cliente', 'tecnico'] } },
    select: { id: true, name: true, email: true, role: true },
    orderBy: { name: 'asc' },
    take: 200,
  });
  const contas = users.filter((u) => TEST_EMAIL.test(u.email ?? '')).map((u) => ({ id: u.id, name: u.name, role: u.role }));
  return NextResponse.json({ contas }, { headers: noStore });
}

/** Gera o acesso do app para a conta de teste escolhida (vale 12 horas). */
export async function POST(req: Request) {
  if (!(await staff())) return NextResponse.json({ error: 'Só a administração pode testar como outra conta.' }, { status: 403, headers: noStore });
  const body = await req.json().catch(() => ({}));
  const id = typeof body?.userId === 'string' ? body.userId : '';
  if (!id) return NextResponse.json({ error: 'Escolha uma conta de teste.' }, { status: 400, headers: noStore });
  const u = await prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true } });
  if (!u || !u.email || !TEST_EMAIL.test(u.email) || !['cliente', 'tecnico'].includes(u.role ?? '')) {
    return NextResponse.json({ error: 'Só contas de teste podem ser usadas aqui.' }, { status: 403, headers: noStore });
  }
  return NextResponse.json({ token: signMobileToken(u.email, 0.5), name: u.name, role: u.role }, { headers: noStore });
}
