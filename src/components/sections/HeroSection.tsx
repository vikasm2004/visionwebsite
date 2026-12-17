"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ChevronDown, MapPin, Download } from "lucide-react";
import heroBg from "@/assets/herosec.png";

export default function HeroSection() {
  const heroRef    = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo(bgRef.current,
          { scale: 1.07 },
          { scale: 1, duration: 2.2, ease: "power2.out" })
        .fromTo(
          contentRef.current?.querySelectorAll(".hero-anim") ?? [],
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.13, ease: "power3.out" },
          "-=1.8"
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-dark via-burgundy/80 to-charcoal/90 z-10" />
        <Image src={heroBg} alt="Raj Nidhi Layout" fill className="object-cover" priority />
        <div className="absolute inset-0 z-10 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 80%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 20%, #287A42 0%, transparent 50%)" }}
        />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <p className="hero-anim opacity-0 text-gold/80 text-xs tracking-[0.4em] uppercase mb-4 font-light">
            Vision Ventures Presents
          </p>

          <h1 className="hero-anim opacity-0 font-playfair text-5xl md:text-7xl lg:text-8xl text-ivory font-semibold leading-tight mb-4">
            Raj Nidhi
            <span className="block text-gradient-gold italic pb-2">Layout</span>
          </h1>

          <div className="hero-anim opacity-0 w-16 h-0.5 bg-gold mb-6" />

          <p className="hero-anim opacity-0 font-playfair text-xl md:text-2xl text-ivory/80 italic mb-4">
            A Place to Belong. A Future to Build.
          </p>

          <p className="hero-anim opacity-0 text-ivory/60 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            Discover thoughtfully planned residential plots in Mysuru, where connectivity,
            comfort, and future possibilities come together.
          </p>

          <div className="hero-anim opacity-0 flex items-center gap-2 text-ivory/50 text-xs mb-8">
            <MapPin size={13} className="text-gold" />
            <span>Mysuru, Karnataka — Near Mysore–Bangalore Expressway</span>
          </div>

          <div className="hero-anim opacity-0 flex flex-wrap gap-3">
            <Link
              href="/projects/raj-nidhi-layout"
              className="bg-gold text-burgundy-dark font-semibold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:bg-gold-light transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5"
            >
              Explore the Project
            </Link>
            <Link
              href="/book-visit"
              className="border border-gold/60 text-gold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:bg-gold/10 transition-all"
            >
              Book a Site Visit
            </Link>
            <a
              href="/brochure.pdf"
              download
              className="flex items-center gap-2 border border-ivory/20 text-ivory/70 text-sm tracking-wider uppercase px-6 py-3.5 rounded hover:border-ivory/40 hover:text-ivory transition-all"
            >
              <Download size={14} /> Brochure
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-ivory/40">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
