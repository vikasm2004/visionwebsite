"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { Download, MapPin, ChevronDown } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ProjectOverview from "@/components/sections/ProjectOverview";
import MasterPlan from "@/components/sections/MasterPlan";
import Amenities from "@/components/sections/Amenities";
import LocationMap from "@/components/sections/LocationMap";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";
import EnquiryForm from "@/components/sections/EnquiryForm";

export default function RajNidhiPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo(bgRef.current, { scale: 1.08 }, { scale: 1, duration: 2.5, ease: "power2.out" })
        .fromTo(
          contentRef.current?.querySelectorAll(".hero-anim") ?? [],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
          "-=2"
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
          <div ref={bgRef} className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-burgundy-dark via-burgundy/80 to-charcoal/90 z-10" />
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80')" }}
            />
            <div
              className="absolute inset-0 z-10 opacity-10"
              style={{ backgroundImage: "radial-gradient(circle at 20% 80%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 20%, #287A42 0%, transparent 50%)" }}
            />
          </div>

          <div ref={contentRef} className="relative z-20 max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-3xl">
              <p className="hero-anim opacity-0 text-gold/80 text-xs tracking-[0.4em] uppercase mb-4 font-light">
                Vision Ventures Presents
              </p>
              <h1 className="hero-anim opacity-0 font-playfair text-5xl md:text-7xl lg:text-8xl text-ivory font-semibold leading-none mb-4">
                Raj Nidhi
                <span className="block text-gradient-gold italic">Layout</span>
              </h1>
              <div className="hero-anim opacity-0 w-16 h-0.5 bg-gold mb-6" />
              <p className="hero-anim opacity-0 font-playfair text-xl md:text-2xl text-ivory/80 italic mb-4">
                Building Your Dream Space
              </p>
              <p className="hero-anim opacity-0 text-ivory/60 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                22 exclusive residential plots in Mysuru — thoughtfully planned with wide roads,
                quality infrastructure, and a prime location near the Mysore–Bangalore Expressway.
              </p>
              <div className="hero-anim opacity-0 flex items-center gap-2 text-ivory/50 text-xs mb-8">
                <MapPin size={13} className="text-gold" />
                <span>Mysuru, Karnataka — Near Mysore–Bangalore Expressway</span>
              </div>
              <div className="hero-anim opacity-0 flex flex-wrap gap-3">
                <Link
                  href="/book-visit"
                  className="bg-gold text-burgundy-dark font-semibold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:bg-gold-light transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5"
                >
                  Book a Site Visit
                </Link>
                <a
                  href="/brochure.pdf"
                  download
                  className="flex items-center gap-2 border border-ivory/30 text-ivory text-sm tracking-wider uppercase px-6 py-3.5 rounded hover:bg-ivory/10 transition-all"
                >
                  <Download size={14} /> Download Brochure
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-ivory/40">
            <span className="text-[10px] tracking-widest uppercase">Scroll</span>
            <ChevronDown size={16} className="animate-bounce" />
          </div>
        </section>

        <ProjectOverview />
        <AboutSection />
        <MasterPlan />
        <Amenities />
        <LocationMap />
        <Gallery />

        {/* CTA */}
        <section className="py-20 bg-burgundy relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gold opacity-20 pointer-events-none" />
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Get In Touch</p>
            <h2 className="font-playfair text-4xl md:text-5xl text-ivory mb-4">
              Schedule Your Visit.<br />
              <span className="italic text-gold">Discover Your Future.</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
            <p className="text-ivory/60 mb-8 text-sm leading-relaxed">
              Experience Raj Nidhi Layout in person. Our team will guide you through the project and answer all your questions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/book-visit"
                className="bg-gold text-burgundy-dark font-semibold px-8 py-3.5 rounded text-sm tracking-wider uppercase hover:bg-gold-light transition-all"
              >
                Book a Site Visit
              </Link>
              <Link
                href="/contact"
                className="border border-ivory/30 text-ivory px-8 py-3.5 rounded text-sm tracking-wider uppercase hover:bg-ivory/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Enquiry */}
        <section className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            <div className="text-center mb-10">
              <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Quick Enquiry</p>
              <h2 className="font-playfair text-3xl text-burgundy mb-3">Send Us a Message</h2>
              <div className="w-10 h-0.5 bg-gold mx-auto" />
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
