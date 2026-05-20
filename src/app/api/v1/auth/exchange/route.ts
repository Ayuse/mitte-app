import { NextResponse } from "next/server";

import { issueToken } from "@/lib/mitte-api/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { email?: string; name?: string } = {};
  try {
    body = await req.json();
  } catch {
    // empty body is fine — we issue a demo token
  }
  const { token, user } = issueToken({
    email: body.email,
    name: body.name,
  });
  return NextResponse.json({ token, user, expires_in: 60 * 60 * 24 * 30 });
}
