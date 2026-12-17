import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/supabase";

const schema = z.object({
  name: z.string().min(2),
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal("")),
  visit_date: z.string().min(1),
  visit_time: z.string().min(1),
  plot_number: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const today = new Date().toISOString().split("T")[0];
  if (parsed.data.visit_date < today) {
    return NextResponse.json({ error: "Visit date cannot be in the past" }, { status: 400 });
  }

  const { error } = await db.from("booking_requests").insert(parsed.data);
  if (error) return NextResponse.json({ error: "Database error" }, { status: 500 });

  return NextResponse.json({ success: true }, { status: 201 });
}
