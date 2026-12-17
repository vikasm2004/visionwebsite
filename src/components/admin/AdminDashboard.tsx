"use client";
import { useEffect, useState, useRef } from "react";
import type { Enquiry, BookingRequest, Plot } from "@/types";
import { LogOut, Download, RefreshCw, Upload, Trash2, ImagePlus } from "lucide-react";

type Tab = "enquiries" | "bookings" | "plots" | "gallery";

type GalleryPhoto = { id: number; url: string; label: string; cat: string; type: string };

export default function AdminDashboard() {
  const [session, setSession] = useState<{ access_token: string; refresh_token: string } | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<Tab>("enquiries");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [plots, setPlots] = useState<Plot[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadLabel, setUploadLabel] = useState("");
  const [uploadCat, setUploadCat] = useState("general");
  const [uploadType, setUploadType] = useState("photo");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    import("@supabase/supabase-js").then(({ createClient }) => {
      const sb = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      sb.auth.getSession().then(({ data }) => {
        if (data.session) setSession(data.session);
      });
    });
  }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) { setLoginError(error.message); return; }
    setSession(data.session);
  };

  const logout = async () => {
    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    await sb.auth.signOut();
    setSession(null);
  };

  const fetchData = async (t: Tab) => {
    if (!session) return;
    setLoading(true);
    if (t === "gallery") {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      setGallery(Array.isArray(data) ? data : []);
    } else {
      const res = await fetch(`/api/admin?resource=${t === "bookings" ? "bookings" : t}`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const data = await res.json();
      if (t === "enquiries") setEnquiries(Array.isArray(data) ? data : []);
      else if (t === "bookings") setBookings(Array.isArray(data) ? data : []);
      else setPlots(Array.isArray(data) ? data : []);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session) fetchData(tab);
  }, [session, tab]);

  const updatePlotStatus = async (id: string, status: Plot["status"]) => {
    if (!session) return;
    await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ resource: "plots", id, status }),
    });
    fetchData("plots");
  };

  const uploadPhoto = async (files: FileList) => {
    if (!session || !files.length) return;
    const maxMB = uploadType === "video" ? 50 : 10;
    for (const file of Array.from(files)) {
      if (file.size > maxMB * 1024 * 1024) {
        alert(`"${file.name}" exceeds ${maxMB}MB limit. Please compress the video before uploading.`);
        return;
      }
    }
    setUploading(true);
    const { createClient } = await import("@supabase/supabase-js");
    const sb = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    );
    await sb.auth.setSession(session);
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop();
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: upErr } = await sb.storage.from("gallery").upload(filename, file, { contentType: file.type, upsert: false });
      if (upErr) { alert(`Upload failed: ${upErr.message}`); continue; }
      const { data: { publicUrl } } = sb.storage.from("gallery").getPublicUrl(filename);
      await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ url: publicUrl, label: uploadLabel || file.name.replace(/\.[^.]+$/, ""), cat: uploadCat, type: uploadType }),
      });
    }
    setUploading(false);
    setUploadLabel("");
    fetchData("gallery");
  };

  const deletePhoto = async (id: number) => {
    if (!session || !confirm("Delete this photo?")) return;
    await fetch("/api/gallery", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ id }),
    });
    fetchData("gallery");
  };

  const exportCSV = (data: Record<string, unknown>[], filename: string) => {
    if (!data.length) return;
    const keys = Object.keys(data[0]);
    const csv = [keys.join(","), ...data.map((r) => keys.map((k) => JSON.stringify(r[k] ?? "")).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-burgundy-dark flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-full border-2 border-gold/60 flex items-center justify-center bg-burgundy-dark mx-auto mb-3">
              <span className="font-playfair text-gold font-bold">VV</span>
            </div>
            <h1 className="font-playfair text-2xl text-burgundy">Admin Login</h1>
            <p className="text-charcoal/50 text-xs mt-1">Vision Ventures Dashboard</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin email" required
              className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" required
              className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold" />
            {loginError && <p className="text-red-500 text-xs">{loginError}</p>}
            <button type="submit"
              className="w-full bg-burgundy text-ivory py-3 rounded-lg text-sm font-semibold hover:bg-burgundy-dark transition-colors">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: Tab[] = ["enquiries", "bookings", "plots", "gallery"];

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="bg-burgundy-dark text-ivory px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-gold/60 flex items-center justify-center">
            <span className="font-playfair text-gold text-xs font-bold">VV</span>
          </div>
          <span className="font-playfair text-sm">Vision Ventures Admin</span>
        </div>
        <button onClick={logout} className="flex items-center gap-1.5 text-ivory/60 hover:text-ivory text-xs transition-colors">
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                tab === t ? "bg-burgundy text-ivory" : "bg-white text-charcoal/60 hover:bg-gold/10 border border-gold/20"
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-4">
          <button onClick={() => fetchData(tab)}
            className="flex items-center gap-1.5 text-xs border border-gold/20 px-3 py-2 rounded hover:bg-gold/10 transition-colors">
            <RefreshCw size={12} /> Refresh
          </button>
          {tab !== "plots" && tab !== "gallery" && (
            <button
              onClick={() => exportCSV(
                (tab === "enquiries" ? enquiries : bookings) as unknown as Record<string, unknown>[],
                `${tab}-${Date.now()}.csv`
              )}
              className="flex items-center gap-1.5 text-xs border border-gold/20 px-3 py-2 rounded hover:bg-gold/10 transition-colors">
              <Download size={12} /> Export CSV
            </button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12 text-charcoal/40">Loading...</div>
        ) : (
          <div className="bg-white rounded-xl border border-gold/15 overflow-hidden shadow-sm">
            {tab === "enquiries" && (
              <table className="w-full text-sm">
                <thead className="bg-burgundy/5 border-b border-gold/15">
                  <tr>{["Name","Mobile","Email","Plot","Message","Status","Date"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs text-charcoal/60 font-medium">{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {enquiries.map((e) => (
                    <tr key={e.id} className="border-b border-gold/10 hover:bg-gold/5">
                      <td className="px-4 py-3">{e.name}</td>
                      <td className="px-4 py-3">{e.mobile}</td>
                      <td className="px-4 py-3 text-xs">{e.email ?? "—"}</td>
                      <td className="px-4 py-3 text-xs">{e.plot_number ?? "—"}</td>
                      <td className="px-4 py-3 text-xs max-w-[150px] truncate">{e.message ?? "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          e.status === "new" ? "bg-green-100 text-green-700" :
                          e.status === "contacted" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"
                        }`}>{e.status}</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-charcoal/50">{new Date(e.created_at).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                  {!enquiries.length && <tr><td colSpan={7} className="text-center py-8 text-charcoal/40">No enquiries yet</td></tr>}
                </tbody>
              </table>
            )}

            {tab === "bookings" && (
              <table className="w-full text-sm">
                <thead className="bg-burgundy/5 border-b border-gold/15">
                  <tr>{["Name","Mobile","Visit Date","Time","Plot","Status","Submitted"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs text-charcoal/60 font-medium">{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b border-gold/10 hover:bg-gold/5">
                      <td className="px-4 py-3">{b.name}</td>
                      <td className="px-4 py-3">{b.mobile}</td>
                      <td className="px-4 py-3 text-xs">{b.visit_date}</td>
                      <td className="px-4 py-3 text-xs">{b.visit_time}</td>
                      <td className="px-4 py-3 text-xs">{b.plot_number ?? "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          b.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                          b.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>{b.status}</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-charcoal/50">{new Date(b.created_at).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                  {!bookings.length && <tr><td colSpan={7} className="text-center py-8 text-charcoal/40">No bookings yet</td></tr>}
                </tbody>
              </table>
            )}

            {tab === "plots" && (
              <table className="w-full text-sm">
                <thead className="bg-burgundy/5 border-b border-gold/15">
                  <tr>{["Plot","Dimensions","Area (sqft)","Status","Action"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs text-charcoal/60 font-medium">{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {plots.map((p) => (
                    <tr key={p.id} className="border-b border-gold/10 hover:bg-gold/5">
                      <td className="px-4 py-3 font-medium">{p.plot_number}</td>
                      <td className="px-4 py-3 text-xs">{p.dimensions ?? "—"}</td>
                      <td className="px-4 py-3 text-xs">{p.area_sqft ?? "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          p.status === "available" ? "bg-green-100 text-green-700" :
                          p.status === "reserved" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"
                        }`}>{p.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={p.status}
                          onChange={(e) => updatePlotStatus(p.id, e.target.value as Plot["status"])}
                          className="text-xs border border-gold/20 rounded px-2 py-1 focus:outline-none focus:border-gold"
                        >
                          <option value="available">Available</option>
                          <option value="reserved">Reserved</option>
                          <option value="sold">Sold</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {!plots.length && <tr><td colSpan={5} className="text-center py-8 text-charcoal/40">No plots found</td></tr>}
                </tbody>
              </table>
            )}

            {tab === "gallery" && (
              <div className="p-6">
                {/* Type toggle */}
                <div className="flex gap-2 mb-4">
                  {["photo", "video"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setUploadType(t)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors ${
                        uploadType === t ? "bg-burgundy text-ivory border-burgundy" : "border-gold/30 text-charcoal/60 hover:border-burgundy/50"
                      }`}
                    >
                      {t === "photo" ? "📷 Photo" : "🎥 Video"}
                    </button>
                  ))}
                </div>

                {/* Upload area */}
                <div
                  className="border-2 border-dashed border-gold/30 rounded-xl p-8 text-center mb-6 hover:border-gold/60 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) uploadPhoto(e.dataTransfer.files); }}
                >
                  <ImagePlus size={32} className="mx-auto text-gold/50 mb-2" />
                  <p className="text-sm text-charcoal/60">
                    Drag & drop {uploadType === "video" ? "videos" : "photos"} here or{" "}
                    <span className="text-burgundy font-medium">click to browse</span>
                  </p>
                  <p className="text-xs text-charcoal/40 mt-1">
                    {uploadType === "video" ? "MP4, MOV, WEBM · max 50MB" : "JPG, PNG, WEBP · max 10MB"}
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={uploadType === "video" ? "video/*" : "image/*"}
                    multiple
                    className="hidden"
                    onChange={(e) => { if (e.target.files) uploadPhoto(e.target.files); }}
                  />
                </div>

                {/* Label + category for upload */}
                <div className="flex gap-3 mb-6">
                  <input
                    value={uploadLabel}
                    onChange={(e) => setUploadLabel(e.target.value)}
                    placeholder={`${uploadType === "video" ? "Video" : "Photo"} label (optional)`}
                    className="flex-1 border border-gold/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                  <select
                    value={uploadCat}
                    onChange={(e) => setUploadCat(e.target.value)}
                    className="border border-gold/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  >
                    {["general","overview","entrance","surroundings","infrastructure","location"].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 bg-burgundy text-ivory px-4 py-2 rounded-lg text-sm font-medium hover:bg-burgundy-dark transition-colors disabled:opacity-60"
                  >
                    <Upload size={14} /> {uploading ? "Uploading..." : "Upload"}
                  </button>
                </div>

                {/* Media grid */}
                {gallery.length === 0 ? (
                  <p className="text-center text-charcoal/40 py-8">No media uploaded yet</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {gallery.map((item) => (
                      <div key={item.id} className="relative group rounded-xl overflow-hidden border border-gold/15">
                        {item.type === "video" ? (
                          <video src={item.url} className="w-full aspect-video object-cover" muted preload="metadata" />
                        ) : (
                          <img src={item.url} alt={item.label} className="w-full h-40 object-cover" />
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex items-center justify-center">
                          <button
                            onClick={() => deletePhoto(item.id)}
                            className="opacity-0 group-hover:opacity-100 bg-red-600 text-white p-2 rounded-full transition-opacity"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="p-2 bg-white">
                          <p className="text-xs font-medium text-charcoal truncate">{item.label || "—"}</p>
                          <p className="text-xs text-charcoal/40">{item.type} · {item.cat}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
