import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/supabase";

function getToken(req: NextRequest) {
  return req.headers.get("authorization")?.replace("Bearer ", "") ?? "";
}

export async function GET(req: NextRequest) {
  const resource = new URL(req.url).searchParams.get("resource");
  const tableMap: Record<string, string> = { enquiries: "enquiries", bookings: "booking_requests", plots: "plots" };
  const table = resource ? tableMap[resource] : null;
  if (!table) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  // plots are public — no auth required
  if (resource !== "plots") {
    const token = getToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data: { user }, error: authErr } = await db.auth.getUser(token);
    if (authErr || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const query = db.from(table).select("*");
  const { data, error } = await (resource === "plots"
    ? query.order("plot_number", { ascending: true })
    : query.order("created_at", { ascending: false }));
  if (error) {
    console.error(`[admin GET] ${resource}:`, error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function PATCH(req: NextRequest) {
  const token = getToken(req);
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: { user }, error: authErr } = await db.auth.getUser(token);
  if (authErr || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body?.id || !body?.resource) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const { resource, id, ...updates } = body;
  const tableMap: Record<string, string> = { plots: "plots", enquiries: "enquiries", bookings: "booking_requests" };
  const table = tableMap[resource];
  if (!table) return NextResponse.json({ error: "Unknown resource" }, { status: 400 });

  const { error } = await db.from(table).update(updates).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
