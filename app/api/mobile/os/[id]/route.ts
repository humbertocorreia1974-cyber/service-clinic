// App nativo — Detalhe de uma OS (checklist, fotos, assinatura, materiais, cobrança) e ajustes.
// Quem vê: equipe interna (qualquer OS), o técnico atribuído e o cliente dono da OS.
// Quem ajusta (PATCH): administração muda valor, prioridade e descrição; o técnico atribuído registra diagnóstico e solução.
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const STAFF = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];
const MANAGERS = ["admin", "gerente"];
const PRIORITIES = ["baixa", "normal", "alta", "urgente"];
const noStore = { "cache-control": "no-store" };

async function access(id: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: NextResponse.json({ error: "Faça login para continuar." }, { status: 401 }) };
  const role = session.user.role ?? "";
  const os = await prisma.serviceOrder.findUnique({
    where: { id },
    include: {
      client: { select: { id: true, userId: true, nomeFantasia: true, phone: true, whatsapp: true, addressStreet: true, addressNumber: true, addressCity: true, latitude: true, longitude: true } },
      technician: { select: { id: true, name: true, phone: true } },
      checklists: { orderBy: { order: "asc" } },
      photos: { orderBy: { createdAt: "desc" }, select: { id: true, url: true, kind: true, caption: true, createdAt: true } },
      signatures: { orderBy: { signedAt: "desc" }, select: { id: true, signerName: true, signedAt: true } },
      review: { select: { rating: true, comment: true } },
      invoiceItems: { select: { invoice: { select: { id: true, status: true, total: true } } } },
    },
  });
  if (!os) return { error: NextResponse.json({ error: "OS não encontrada." }, { status: 404 }) };
  const isStaff = STAFF.includes(role);
  const isTech = role === "tecnico" && os.assignedToId === session.user.id;
  const isClient = role === "cliente" && os.client.userId === session.user.id;
  if (!isStaff && !isTech && !isClient) return { error: NextResponse.json({ error: "OS não encontrada." }, { status: 404 }) };
  return { session, role, os, isStaff, isTech, isClient, isManager: MANAGERS.includes(role) };
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const a = await access(params.id);
  if ("error" in a) return a.error;
  const { os } = a;
  const inv = os.invoiceItems.map((i) => i.invoice);
  return NextResponse.json(
    {
      can: { trabalhar: a.isTech || a.isManager, gerir: a.isManager, cliente: a.isClient },
      os: {
        id: os.id,
        code: os.code,
        type: os.type,
        status: os.status,
        priority: os.priority,
        description: os.description,
        diagnosis: os.diagnosis,
        solution: os.solution,
        scheduledAt: os.scheduledAt,
        startedAt: os.startedAt,
        finishedAt: os.finishedAt,
        city: os.city,
        address: os.address || [os.client.addressStreet, os.client.addressNumber].filter(Boolean).join(", ") || null,
        totalValue: os.totalValue ? Number(os.totalValue) : null,
        clientApprovedAt: os.clientApprovedAt,
        materialsPlanned: os.materialsPlanned,
        materialsUsed: os.materialsUsed,
        client: {
          id: os.client.id,
          name: os.client.nomeFantasia,
          phone: a.isClient ? null : os.client.whatsapp || os.client.phone || null,
          latitude: os.client.latitude,
          longitude: os.client.longitude,
        },
        technician: os.technician ? { id: os.technician.id, name: os.technician.name, phone: a.isClient && os.status === "concluida" ? null : os.technician.phone } : null,
        checklist: os.checklists.map((c) => ({ id: c.id, label: c.itemLabel, group: c.itemGroup, done: c.done })),
        photos: os.photos,
        signatures: os.signatures,
        review: os.review,
        hasCharge: inv.length > 0,
        pendingInvoice: inv.find((i) => i.status === "pendente") ? { id: inv.find((i) => i.status === "pendente")!.id, total: Number(inv.find((i) => i.status === "pendente")!.total) } : null,
      },
    },
    { headers: noStore },
  );
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const a = await access(params.id);
  if ("error" in a) return a.error;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Dados inválidos." }, { status: 400, headers: noStore });

  const data: Record<string, unknown> = {};
  const text = (v: unknown, max: number) => (v == null || v === "" ? null : String(v).trim().slice(0, max));

  if (a.isManager) {
    if ("totalValue" in body) {
      if (body.totalValue === null || body.totalValue === "") data.totalValue = null;
      else {
        const n = Number(String(body.totalValue).replace(/\./g, "").replace(",", "."));
        if (!Number.isFinite(n) || n < 0 || n > 1_000_000) return NextResponse.json({ error: "Valor inválido." }, { status: 400, headers: noStore });
        data.totalValue = n.toFixed(2);
      }
    }
    if ("priority" in body) {
      if (!PRIORITIES.includes(String(body.priority))) return NextResponse.json({ error: "Prioridade inválida." }, { status: 400, headers: noStore });
      data.priority = String(body.priority);
    }
    if ("description" in body) data.description = text(body.description, 2000);
  }
  if (a.isTech || a.isManager) {
    if ("diagnosis" in body) data.diagnosis = text(body.diagnosis, 2000);
    if ("solution" in body) data.solution = text(body.solution, 2000);
  }
  if (!Object.keys(data).length) return NextResponse.json({ error: "Nada para salvar com o seu perfil." }, { status: 403, headers: noStore });

  const updated = await prisma.serviceOrder.update({ where: { id: a.os.id }, data, select: { id: true } });
  await prisma.auditLog.create({
    data: { actorId: a.session.user.id, action: "update", entity: "ServiceOrder", entityId: updated.id, metadata: { via: "app", campos: Object.keys(data) } },
  });
  return NextResponse.json({ ok: true }, { headers: noStore });
}
