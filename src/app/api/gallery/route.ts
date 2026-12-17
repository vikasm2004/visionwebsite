import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export const config = { api: { bodyParser: false, responseLimit: false } };
export const maxDuration = 60;

async function getUser(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "") ?? "";
  if (!token) return null;
  const { data: { user } } = await db.auth.getUser(token);
  return user;
}

// GET — list all photos
export async function GET() {
  const { data, error } = await db
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// POST — save metadata (file already uploaded to storage from browser)
export async function POST(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { url, label, cat, type } = await req.json();
  if (!url) return NextResponse.json({ error: "No url" }, { status: 400 });

  const { data, error } = await db
    .from("gallery_photos")
    .insert({ url, label: label || "", cat: cat || "general", type: type || "photo" })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(data, { status: 201 });
}

// DELETE — remove photo by id
export async function DELETE(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "No id" }, { status: 400 });

  const { data: photo } = await db
    .from("gallery_photos")
    .select("url")
    .eq("id", id)
    .single();

  if (photo?.url) {
    const filename = photo.url.split("/").pop();
    if (filename) await db.storage.from("gallery").remove([filename]);
  }

  const { error } = await db.from("gallery_photos").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
