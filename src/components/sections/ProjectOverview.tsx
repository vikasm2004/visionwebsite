"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "2 Ac 22 G", label: "Total Project Area", sub: "Acres & Guntas" },
  { value: "22", label: "Exclusive Plots", sub: "Residential" },
  { value: "12 M", label: "Main Road Width", sub: "Internal Road" },
  { value: "9 M", label: "Other Roads", sub: "Internal Roads" },
];

export default function ProjectOverview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proj-anim",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-burgundy-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial-gold opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="proj-anim opacity-0 text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">The Project</p>
          <h2 className="proj-anim opacity-0 font-playfair text-4xl md:text-5xl text-ivory mb-4 leading-tight">
            Small Community.<br />
            <span className="text-gradient-gold italic pb-1 block">Big Possibilities.</span>
          </h2>
          <div className="proj-anim opacity-0 w-12 h-0.5 bg-gold mx-auto mb-6" />
          <p className="proj-anim opacity-0 text-ivory/60 max-w-2xl mx-auto leading-relaxed">
            Raj Nidhi Layout is a carefully planned residential plotted development in Mysuru,
            offering 22 exclusive plots across 2 Acres 22 Guntas. Designed with wide internal
            roads, quality infrastructure, and a connected location near the Mysore–Bangalore Expressway.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="proj-anim opacity-0 gold-border rounded-xl p-6 text-center bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <p className="font-playfair text-3xl md:text-4xl text-gold font-semibold mb-1 group-hover:scale-105 transition-transform">
                {s.value}
              </p>
              <p className="text-ivory text-sm font-medium mb-0.5">{s.label}</p>
              <p className="text-ivory/40 text-xs">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Project details */}
        <div className="proj-anim opacity-0 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Project Name",
              value: "Raj Nidhi Layout",
              icon: "🏡",
            },
            {
              title: "Location",
              value: "Mysuru, Karnataka",
              icon: "📍",
            },
            {
              title: "Marketing Partner",
              value: "Vision Ventures",
              icon: "🤝",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 p-5 rounded-xl border border-gold/20 bg-white/5">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-ivory/50 text-xs tracking-wider uppercase mb-0.5">{item.title}</p>
                <p className="text-ivory font-playfair text-lg">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
