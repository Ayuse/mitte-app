import { NextResponse } from "next/server";

import { createSoulId, lookupToken } from "@/lib/mitte-api/store";

export const dynamic = "force-dynamic";

const bearer = (req: Request): string | undefined => {
  const h = req.headers.get("authorization") ?? "";
  const m = /^Bearer\s+(.+)$/i.exec(h);
  return m?.[1];
};

export async function POST(req: Request) {
  const user = lookupToken(bearer(req));
  if (!user) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }
  let body: { name?: string; photos?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!body.name || typeof body.photos !== "number") {
    return NextResponse.json(
      {
        error: "missing_fields",
        message: "name (string) and photos (number) are required",
      },
      { status: 400 }
    );
  }
  if (body.photos < 3) {
    return NextResponse.json(
      {
        error: "too_few_photos",
        message: "Need at least 3 photos",
      },
      { status: 400 }
    );
  }
  const soul = createSoulId({
    user_id: user.id,
    name: body.name,
    photos: body.photos,
  });
  return NextResponse.json(soul, { status: 202 });
}
