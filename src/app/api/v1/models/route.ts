import { NextResponse } from "next/server";

import { listModels } from "@/lib/mitte-api/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ data: listModels() });
}
