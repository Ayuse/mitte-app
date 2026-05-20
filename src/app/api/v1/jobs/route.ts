import { NextResponse } from "next/server";

import {
  createJob,
  getModel,
  listJobs,
  lookupToken,
} from "@/lib/mitte-api/store";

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
  let body: { model?: string; prompt?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  if (!body.model || !body.prompt) {
    return NextResponse.json(
      { error: "missing_fields", message: "model and prompt are required" },
      { status: 400 }
    );
  }
  if (!getModel(body.model)) {
    return NextResponse.json(
      {
        error: "unknown_model",
        message: `unknown model "${body.model}". try /v1/models`,
      },
      { status: 400 }
    );
  }
  const job = createJob({
    user_id: user.id,
    model: body.model,
    prompt: body.prompt,
  });
  return NextResponse.json(job, { status: 202 });
}

export async function GET(req: Request) {
  const user = lookupToken(bearer(req));
  if (!user) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }
  return NextResponse.json({ data: listJobs(user.id) });
}
