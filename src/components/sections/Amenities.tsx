"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Road, Droplets, Trees, Footprints, Waves } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const amenities = [
  {
    icon: Zap,
    title: "Underground Cable",
    desc: "Concealed electrical cabling for a clean, safe streetscape.",
  },
  {
    icon: Road,
    title: "Asphalt Roads",
    desc: "Well-laid asphalt internal roads for smooth, all-weather access.",
  },
  {
    icon: Droplets,
    title: "UGD",
    desc: "Underground drainage system for hygienic waste management.",
  },
  {
    icon: Trees,
    title: "Green Parks",
    desc: "Dedicated green spaces for recreation and a healthy environment.",
  },
  {
    icon: Footprints,
    title: "Avenue Plantation & Footpaths",
    desc: "Tree-lined avenues with pedestrian-friendly footpaths.",
  },
  {
    icon: Waves,
    title: "Box-Type Concrete Drains",
    desc: "Engineered concrete drainage for effective stormwater management.",
  },
];

export default function Amenities() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".am-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="amenities" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #D4AF37 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Infrastructure</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-ivory mb-4">
            Built for <span className="text-gradient-gold italic">Quality Living</span>
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-ivory/50 max-w-xl mx-auto text-sm leading-relaxed">
            Every amenity at Raj Nidhi Layout is designed to ensure a comfortable, connected, and sustainable residential experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {amenities.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="am-card opacity-0 group p-6 rounded-xl border border-gold/15 bg-white/5 hover:bg-white/10 hover:border-gold/40 transition-all duration-300 cursor-default"
            >
              <div className="w-12 h-12 rounded-lg bg-burgundy/30 border border-gold/20 flex items-center justify-center mb-4 group-hover:bg-burgundy/50 transition-colors">
                <Icon size={22} className="text-gold" />
              </div>
              <h3 className="font-playfair text-ivory text-lg mb-2">{title}</h3>
              <p className="text-ivory/50 text-sm leading-relaxed">{desc}</p>
              <div className="mt-4 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
