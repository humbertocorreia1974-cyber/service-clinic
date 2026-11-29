import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CATEGORY_META } from "@/lib/part-categories";

export const dynamic = "force-dynamic";

// Cadastro de produto (somente admin/gerente). Fotos entram via /api/upload.
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !["admin", "gerente"].includes(session.user.role ?? "")) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const b = await request.json().catch(() => null);
    const name = String(b?.name ?? "").trim().slice(0, 200);
    const sku = String(b?.sku ?? "").trim().slice(0, 60);
    const salePrice = Number(b?.salePrice);
    if (!name || !sku) return NextResponse.json({ error: "Informe nome e SKU." }, { status: 400 });
    if (!Number.isFinite(salePrice) || salePrice < 0) {
      return NextResponse.json({ error: "Preço inválido." }, { status: 400 });
    }
    const category = b?.category in CATEGORY_META ? b.category : "geral";
    const images: string[] = Array.isArray(b?.images)
      ? b.images.filter((u: unknown) => typeof u === "string" && /^https?:\/\//.test(u)).slice(0, 10)
      : [];
    const exists = await prisma.part.findUnique({ where: { sku }, select: { id: true } });
    if (exists) return NextResponse.json({ error: "Já existe produto com este SKU." }, { status: 409 });
    const part = await prisma.part.create({
      data: {
        name,
        sku,
        category,
        description: b?.description ? String(b.description).slice(0, 4000) : null,
        brand: b?.brand ? String(b.brand).slice(0, 80) : null,
        costPrice: Number(b?.costPrice) > 0 ? Number(b.costPrice) : 0,
        salePrice,
        stockQty: Math.max(0, Math.trunc(Number(b?.stockQty) || 0)),
        images,
        imageUrl: images[0] ?? null,
        publicVisible: b?.publicVisible !== false,
      },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, id: part.id }, { status: 201 });
  } catch (e) {
    console.error("[POST /api/pecas]", e);
    return NextResponse.json({ error: "Não foi possível cadastrar o produto." }, { status: 500 });
  }
}
