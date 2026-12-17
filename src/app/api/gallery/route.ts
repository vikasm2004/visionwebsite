import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/supabase";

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
    .order("position", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// POST — upload photo (multipart/form-data)
export async function POST(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file") as File | null;
  const label = (form.get("label") as string) || "";
  const cat = (form.get("cat") as string) || "general";

  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

  const ext = file.name.split(".").pop();
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error: uploadErr } = await db.storage
    .from("gallery")
    .upload(filename, file, { contentType: file.type, upsert: false });
  if (uploadErr) return NextResponse.json({ error: uploadErr.message }, { status: 500 });

  const { data: { publicUrl } } = db.storage.from("gallery").getPublicUrl(filename);

  const { data, error } = await db
    .from("gallery_photos")
    .insert({ url: publicUrl, label, cat })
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
