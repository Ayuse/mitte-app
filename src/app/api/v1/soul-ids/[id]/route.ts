import { NextResponse } from "next/server";

import { getSoulId, lookupToken } from "@/lib/mitte-api/store";

export const dynamic = "force-dynamic";

const bearer = (req: Request): string | undefined => {
  const h = req.headers.get("authorization") ?? "";
  const m = /^Bearer\s+(.+)$/i.exec(h);
  return m?.[1];
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = lookupToken(bearer(req));
  if (!user) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }
  const { id } = await params;
  const soul = getSoulId(id, user.id);
  if (!soul) {
    return NextResponse.json(
      { error: "not_found", message: `no soul-id "${id}"` },
      { status: 404 }
    );
  }
  return NextResponse.json(soul);
}
