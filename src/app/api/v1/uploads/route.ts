import { NextResponse } from "next/server";

import { createUpload, lookupToken } from "@/lib/mitte-api/store";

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
  let body: { filename?: string; size_bytes?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!body.filename || typeof body.size_bytes !== "number") {
    return NextResponse.json(
      {
        error: "missing_fields",
        message: "filename (string) and size_bytes (number) are required",
      },
      { status: 400 }
    );
  }
  const upload = createUpload({
    user_id: user.id,
    filename: body.filename,
    size_bytes: body.size_bytes,
  });
  return NextResponse.json(upload, { status: 201 });
}
