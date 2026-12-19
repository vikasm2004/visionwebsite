"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, MapPin } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

type PlotStatus = "available" | "reserved" | "sold";
type Plot = { id: string; plot_number: string; status: PlotStatus; dimensions?: string; area_sqft?: number };

const STATUS_COLORS: Record<PlotStatus, string> = {
  available: "#287A42",
  reserved: "#D4AF37",
  sold: "#650D21",
};

const FALLBACK: Plot[] = Array.from({ length: 22 }, (_, i) => ({
  id: String(i + 1),
  plot_number: `Plot ${i + 1}`,
  status: "available",
}));

export default function MasterPlan() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Plot | null>(null);
  const [plots, setPlots] = useState<Plot[]>(FALLBACK);

  useEffect(() => {
    fetch("/api/admin?resource=plots", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data) && data.length) setPlots(data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".mp-anim", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="master-plan" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="mp-anim opacity-0 text-gold text-xs tracking-[0.4em] uppercase mb-3">Interactive</p>
          <h2 className="mp-anim opacity-0 font-playfair text-4xl md:text-5xl text-burgundy mb-4">Master Plan</h2>
          <div className="mp-anim opacity-0 w-12 h-0.5 bg-gold mx-auto mb-4" />
          <p className="mp-anim opacity-0 text-charcoal/60 max-w-xl mx-auto text-sm">
            Click on any plot to view its status and details.
          </p>
        </div>

        {/* Legend */}
        <div className="mp-anim opacity-0 flex flex-wrap justify-center gap-6 mb-8">
          {Object.entries(STATUS_COLORS).map(([status, color]) => (
            <div key={status} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: color }} />
              <span className="text-xs text-charcoal/70 capitalize">{status}</span>
            </div>
          ))}
        </div>

        {/* Plot grid */}
        <div className="mp-anim opacity-0">
          <div className="mb-2 text-center">
            <span className="text-xs text-charcoal/40 tracking-widest uppercase">12 Metre Main Road</span>
          </div>
          <div className="border-2 border-gold/30 rounded-xl p-6 bg-white shadow-sm">
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
              {plots.map((plot) => (
                <button
                  key={plot.id}
                  onClick={() => setSelected(plot)}
                  className="aspect-square rounded border-2 flex flex-col items-center justify-center text-white text-xs font-semibold transition-all hover:scale-105 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gold"
                  style={{
                    backgroundColor: STATUS_COLORS[plot.status] ?? STATUS_COLORS.available,
                    borderColor: selected?.id === plot.id ? "#D4AF37" : "transparent",
                  }}
                  aria-label={`${plot.plot_number} - ${plot.status}`}
                >
                  <span className="text-[10px] opacity-70">P</span>
                  <span>{plot.plot_number.replace("Plot ", "")}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 text-center">
              <span className="text-xs text-charcoal/40 tracking-widest uppercase">9 Metre Internal Roads</span>
            </div>
          </div>
        </div>

        <p className="mp-anim opacity-0 text-center text-xs text-charcoal/40 mt-4">
          * Schematic representation. Refer to official master plan for exact boundaries.
        </p>

        <div className="mp-anim opacity-0 text-center mt-6">
          <Link href="/master-plan" className="inline-flex items-center gap-2 text-burgundy border border-burgundy/30 px-6 py-2.5 rounded text-sm hover:bg-burgundy hover:text-ivory transition-all">
            <MapPin size={14} /> View Full Master Plan
          </Link>
        </div>
      </div>

      {/* Plot detail popup */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50"
          onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-playfair text-xl text-burgundy">{selected.plot_number}</h3>
              <button onClick={() => setSelected(null)} className="text-charcoal/40 hover:text-charcoal">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm py-2 border-b border-gold/10">
                <span className="text-charcoal/60">Status</span>
                <span className="capitalize font-semibold px-2 py-0.5 rounded-full text-white text-xs"
                  style={{ backgroundColor: STATUS_COLORS[selected.status] }}>
                  {selected.status}
                </span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-gold/10">
                <span className="text-charcoal/60">Dimensions</span>
                <span className="text-charcoal/80">{selected.dimensions ?? "—"}</span>
              </div>
              <div className="flex justify-between text-sm py-2">
                <span className="text-charcoal/60">Area</span>
                <span className="text-charcoal/80">{selected.area_sqft ? `${selected.area_sqft} sqft` : "—"}</span>
              </div>
            </div>
            {selected.status === "available" ? (
              <Link href={`/contact?plot=${encodeURIComponent(selected.plot_number)}`}
                className="block w-full bg-burgundy text-ivory text-center py-3 rounded-lg text-sm font-semibold hover:bg-burgundy-dark transition-colors">
                Enquire About This Plot
              </Link>
            ) : (
              <p className="text-center text-sm text-charcoal/50">
                This plot is {selected.status}.{" "}
                <Link href="/contact" className="text-burgundy underline">Contact us</Link> for other options.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
