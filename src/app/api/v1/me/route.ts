import { NextResponse } from "next/server";

import { lookupToken } from "@/lib/mitte-api/store";

export const dynamic = "force-dynamic";

const bearer = (req: Request): string | undefined => {
  const h = req.headers.get("authorization") ?? "";
  const m = /^Bearer\s+(.+)$/i.exec(h);
  return m?.[1];
};

export async function GET(req: Request) {
  const user = lookupToken(bearer(req));
  if (!user) {
    return NextResponse.json(
      { error: "not_authenticated", message: "Missing or invalid token." },
      { status: 401 }
    );
  }
  return NextResponse.json({ user });
}
