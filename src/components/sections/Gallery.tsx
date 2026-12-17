"use client";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X, ZoomIn, Play, ImageOff } from "lucide-react";

type GalleryItem = { id: number; url: string; label: string; cat: string; type?: string };

function isVideo(item: GalleryItem) {
  return item.type === "video" || /\.(mp4|mov|webm|avi)$/i.test(item.url);
}

function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const [err, setErr] = useState(false);
  if (err) return (
    <div className="w-full aspect-[4/3] bg-burgundy/5 flex flex-col items-center justify-center gap-2">
      <ImageOff size={28} className="text-burgundy/20" />
      <span className="text-xs text-charcoal/30">Image unavailable</span>
    </div>
  );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
      onError={() => setErr(true)}
    />
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState("all");
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setItems(data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cats = ["all", ...Array.from(new Set(items.map((i) => i.cat)))];
  const filtered = cat === "all" ? items : items.filter((g) => g.cat === cat);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gal-item",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power3.out" }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [items, cat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section ref={sectionRef} id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Gallery</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-burgundy mb-4">Project Visuals</h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-charcoal/50 text-xs italic">
            Conceptual renders and location imagery. Actual project photographs will be added as development progresses.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-xs tracking-wider uppercase px-4 py-2 rounded-full border transition-all ${
                cat === c
                  ? "bg-burgundy text-ivory border-burgundy"
                  : "border-burgundy/20 text-charcoal/60 hover:border-burgundy/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        {loading ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="break-inside-avoid rounded-xl overflow-hidden bg-burgundy/5 animate-pulse aspect-[4/3]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-charcoal/40 py-16">No media uploaded yet.</p>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="gal-item opacity-0 break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden shadow-sm"
                onClick={() => setLightbox(item)}
              >
                {isVideo(item) ? (
                  <video
                    src={item.url}
                    className="w-full aspect-video object-cover"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <GalleryImage src={item.url} alt={item.label} />
                )}
                <div className="absolute inset-0 bg-burgundy-dark/0 group-hover:bg-burgundy-dark/50 transition-all duration-300 flex items-center justify-center">
                  {isVideo(item)
                    ? <Play size={36} className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300 fill-ivory" />
                    : <ZoomIn size={28} className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  }
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-ivory text-xs">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-4 right-4 text-ivory/60 hover:text-ivory" onClick={() => setLightbox(null)}>
            <X size={28} />
          </button>
          {lightbox.type === "video" || isVideo(lightbox) ? (
            <video
              src={lightbox.url}
              className="max-w-full max-h-[85vh] rounded-xl"
              controls
              autoPlay
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={lightbox.url}
              alt={lightbox.label}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          )}
          <p className="absolute bottom-6 text-ivory/60 text-sm">{lightbox.label}</p>
        </div>
      )}
    </section>
  );
}
