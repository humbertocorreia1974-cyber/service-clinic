import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Moderação: admin/gerente remove avaliação indevida.
export async function DELETE(_req: Request, { params }: { params: { id: string; reviewId: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !["admin", "gerente"].includes(session.user.role ?? "")) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const r = await prisma.partReview.deleteMany({ where: { id: params.reviewId, partId: params.id } });
    if (!r.count) return NextResponse.json({ error: "Avaliação não encontrada." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[DELETE review]", e);
    return NextResponse.json({ error: "Não foi possível remover." }, { status: 500 });
  }
}
