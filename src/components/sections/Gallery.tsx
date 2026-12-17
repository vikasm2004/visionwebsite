"use client";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type GalleryItem = { id: number; url: string; label: string; cat: string };

const FALLBACK = [
  { id: 1, url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80", label: "Project Overview", cat: "overview" },
  { id: 2, url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", label: "Entrance Gateway", cat: "entrance" },
  { id: 3, url: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&q=80", label: "Surroundings", cat: "surroundings" },
  { id: 4, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", label: "Green Landscape", cat: "surroundings" },
  { id: 5, url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", label: "Infrastructure", cat: "infrastructure" },
  { id: 6, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80", label: "Location Connectivity", cat: "location" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState("all");
  const [items, setItems] = useState<GalleryItem[]>(FALLBACK);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data) && data.length) setItems(data); })
      .catch(() => {});
  }, []);

  const cats = ["all", ...Array.from(new Set(items.map((i) => i.cat)))];
  const filtered = cat === "all" ? items : items.filter((g) => g.cat === cat);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gal-item",
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [cat]);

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
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="gal-item opacity-0 break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden"
              onClick={() => setLightbox(item)}
            >
              <img
                src={item.url}
                alt={item.label}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-burgundy-dark/0 group-hover:bg-burgundy-dark/50 transition-all duration-300 flex items-center justify-center">
                <ZoomIn size={28} className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-ivory text-xs">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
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
          <img
            src={lightbox.url}
            alt={lightbox.label}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 text-ivory/60 text-sm">{lightbox.label}</p>
        </div>
      )}
    </section>
  );
}
