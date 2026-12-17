"use client";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { X, ZoomIn, Play } from "lucide-react";

type GalleryItem = { id: number; url: string; label: string; cat: string; type?: string };

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState("all");
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setItems(data); })
      .catch(() => {});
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
        {filtered.length === 0 ? (
          <p className="text-center text-charcoal/40 py-16">No media uploaded yet.</p>
        ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="gal-item opacity-0 break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden"
              onClick={() => setLightbox(item)}
            >
              {item.type === "video" ? (
                <video
                  src={item.url}
                  className="w-full aspect-video object-cover"
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <Image
                  src={item.url}
                  alt={item.label}
                  width={800}
                  height={600}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-burgundy-dark/0 group-hover:bg-burgundy-dark/50 transition-all duration-300 flex items-center justify-center">
                {item.type === "video"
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
          {lightbox.type === "video" ? (
            <video
              src={lightbox.url}
              className="max-w-full max-h-[85vh] rounded-xl"
              controls
              autoPlay
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <Image
              src={lightbox.url}
              alt={lightbox.label}
              width={1200}
              height={900}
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
