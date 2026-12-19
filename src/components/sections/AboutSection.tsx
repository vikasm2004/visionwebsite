"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-anim",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image collage */}
          <div className="about-anim opacity-0 relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 h-56 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80')" }} />
              </div>
              <div className="h-40 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80')" }} />
              </div>
              <div className="h-40 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&q=80')" }} />
              </div>
            </div>
            {/* Gold accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-lg -z-10" />
          </div>

          {/* Right — content */}
          <div>
            <p className="about-anim opacity-0 text-gold text-xs tracking-[0.4em] uppercase mb-3">About Us</p>
            <h2 className="about-anim opacity-0 font-playfair text-4xl md:text-5xl text-burgundy leading-tight mb-6">
              Your Vision.<br />
              <span className="italic text-burgundy/70">Our Commitment.</span>
            </h2>
            <div className="about-anim opacity-0 w-12 h-0.5 bg-gold mb-6" />
            <p className="about-anim opacity-0 text-charcoal/70 leading-relaxed mb-5">
              Vision Ventures is a real estate development and marketing organization dedicated to
              creating thoughtfully planned residential opportunities in Mysuru, Karnataka. We believe
              that every family deserves a well-located, well-planned piece of land to call their own.
            </p>
            <p className="about-anim opacity-0 text-charcoal/70 leading-relaxed mb-8">
              Our approach combines careful site selection, transparent dealings, and a genuine
              commitment to customer satisfaction. Raj Nidhi Layout reflects our philosophy — a
              small, exclusive community designed with quality infrastructure and long-term value in mind.
            </p>
            <div className="about-anim opacity-0 grid grid-cols-2 gap-4">
              {[
                { label: "Customer First", desc: "Transparent, honest dealings at every step." },
                { label: "Quality Infrastructure", desc: "Planned roads, drainage, and utilities." },
                { label: "Prime Location", desc: "Strategically located near key Mysuru landmarks." },
                { label: "Legal Clarity", desc: "Clear documentation and approvals." },
              ].map((item) => (
                <div key={item.label} className="p-4 border border-gold/20 rounded-lg hover:border-gold/50 transition-colors">
                  <p className="font-playfair text-burgundy font-semibold text-sm mb-1">{item.label}</p>
                  <p className="text-charcoal/60 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
