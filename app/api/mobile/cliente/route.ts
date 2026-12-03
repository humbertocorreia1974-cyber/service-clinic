// App nativo — Portal do cliente. Mesmas consultas e regras de /portal (inclusive o "ver como" só para a equipe).
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildPixPayload, getPixConfig } from "@/lib/pix";
import { isMercadoPagoConfigured } from "@/lib/mercadopago";

export const dynamic = "force-dynamic";

const STAFF_PREVIEW = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  const cid = new URL(req.url).searchParams.get("cliente");
  const preview = !!cid && STAFF_PREVIEW.includes(session.user.role ?? "");
  const client = preview
    ? await prisma.client.findUnique({ where: { id: cid as string } })
    : await prisma.client.findUnique({ where: { userId: session.user.id } });
  if (!client) return NextResponse.json({ error: "Esta conta não é de cliente." }, { status: 404 });

  const [orders, partOrders, laudos] = await Promise.all([
    prisma.serviceOrder.findMany({
      where: { clientId: client.id, status: { not: "cancelada" } },
      include: {
        technician: { select: { name: true, phone: true } },
        review: { select: { rating: true, comment: true } },
        invoiceItems: { include: { invoice: { select: { id: true, status: true, total: true } } } },
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    prisma.partOrder.findMany({
      where: {
        OR: [
          { clientId: client.id },
          { AND: [{ clientId: null }, { customerEmail: { equals: client.email, mode: "insensitive" } }] },
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.laudo.findMany({
      where: { clientId: client.id, status: { in: ["emitido", "assinado", "arquivado"] } },
      select: { id: true, code: true, type: true, title: true, status: true, signedAt: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  const pix = getPixConfig();
  return NextResponse.json(
    {
      preview,
      client: { id: client.id, nomeFantasia: client.nomeFantasia },
      mercadoPagoEnabled: isMercadoPagoConfigured(),
      orders: orders.map((os) => {
        const pending = os.invoiceItems.find((i) => i.invoice.status === "pendente");
        const pendingTotal = pending ? Number(pending.invoice.total) : null;
        return {
          id: os.id,
          code: os.code,
          type: os.type,
          status: os.status,
          technicianName: os.technician?.name ?? null,
          technicianPhone: os.technician?.phone ?? null,
          scheduledAt: os.scheduledAt ? os.scheduledAt.toISOString() : null,
          totalValue: os.totalValue ? Number(os.totalValue) : null,
          clientApprovedAt: os.clientApprovedAt ? os.clientApprovedAt.toISOString() : null,
          review: os.review ? { rating: os.review.rating, comment: os.review.comment } : null,
          pendingInvoiceId: pending ? pending.invoice.id : null,
          pendingInvoiceTotal: pendingTotal,
          pixPayload: pix && pendingTotal ? buildPixPayload({ key: pix.key, merchantName: pix.merchantName, merchantCity: pix.merchantCity, amount: pendingTotal, txid: os.code }) : null,
        };
      }),
      laudos: laudos.map((l) => ({ id: l.id, code: l.code, type: l.type, title: l.title, status: l.status, createdAt: l.createdAt.toISOString() })),
      partOrders: partOrders.map((o) => ({ id: o.id, code: o.code, status: o.status, total: Number(o.total), createdAt: o.createdAt.toISOString() })),
    },
    { headers: { "cache-control": "no-store" } },
  );
}
