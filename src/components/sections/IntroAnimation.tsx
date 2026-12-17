"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface Props {
  onComplete: () => void;
}

// Static particle data — no Math.random() at render time
const PARTICLES = [
  { left: "12%", top: "18%", dur: 2.1, delay: 0.3 },
  { left: "28%", top: "72%", dur: 1.8, delay: 0.7 },
  { left: "45%", top: "35%", dur: 2.4, delay: 0.1 },
  { left: "63%", top: "55%", dur: 1.9, delay: 1.1 },
  { left: "78%", top: "22%", dur: 2.2, delay: 0.5 },
  { left: "88%", top: "68%", dur: 1.7, delay: 0.9 },
  { left: "5%",  top: "45%", dur: 2.0, delay: 1.4 },
  { left: "35%", top: "88%", dur: 2.3, delay: 0.2 },
  { left: "55%", top: "12%", dur: 1.6, delay: 1.6 },
  { left: "72%", top: "40%", dur: 2.5, delay: 0.4 },
  { left: "20%", top: "60%", dur: 1.8, delay: 1.2 },
  { left: "90%", top: "30%", dur: 2.1, delay: 0.8 },
];

export default function IntroAnimation({ onComplete }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const panelLeftRef = useRef<HTMLDivElement>(null);
  const panelRightRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(true);

  const skip = () => {
    gsap.killTweensOf("*");
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => { setVisible(false); onComplete(); },
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setVisible(false); onComplete(); return; }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => { setVisible(false); onComplete(); },
      });

      // Phase 1 — cinematic opening
      tl.set(overlayRef.current, { opacity: 1 })
        .fromTo(glowRef.current,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" })
        .fromTo(lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, "-=0.3")

      // Phase 2 — logo reveal
        .fromTo(logoRef.current,
          { opacity: 0, scale: 0.85, filter: "blur(8px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }, "-=0.1")

      // Phase 3 — brand statement
        .fromTo(titleRef.current,
          { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.1")
        .fromTo(taglineRef.current,
          { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.2")
        .fromTo(captionRef.current,
          { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.15")

      // Phase 4 — transition
        .add(() => {}, "+=0.5")
        .to([logoRef.current, titleRef.current, taglineRef.current, captionRef.current],
          { y: -30, opacity: 0, duration: 0.4, ease: "power2.in" })
        .to(panelLeftRef.current,
          { x: "-100%", duration: 0.7, ease: "power3.inOut" }, "-=0.1")
        .to(panelRightRef.current,
          { x: "100%", duration: 0.7, ease: "power3.inOut" }, "<")
        .to(overlayRef.current, { opacity: 0, duration: 0.3 }, "-=0.2");

      gsap.fromTo(skipRef.current, { opacity: 0 }, { opacity: 1, delay: 0.5, duration: 0.4 });
    });

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div ref={overlayRef} id="intro-overlay" aria-label="Vision Ventures intro animation">
      {/* Radial gold glow */}
      <div ref={glowRef} className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.18) 0%, transparent 70%)" }} />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full opacity-40"
            style={{
              left: p.left,
              top: p.top,
              backgroundColor: "#D4AF37",
              animation: `goldPulse ${p.dur}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Gold line */}
      <div
        ref={lineRef}
        className="absolute top-1/2 left-0 w-full h-px opacity-60"
        style={{ background: "linear-gradient(to right, transparent, #D4AF37, transparent)" }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
        {/* Logo */}
        <div ref={logoRef} className="mb-2">
          <div
            className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center"
            style={{
              border: "2px solid rgba(212,175,55,0.6)",
              backgroundColor: "rgba(57,9,21,0.8)",
              boxShadow: "0 0 40px rgba(212,175,55,0.3)",
            }}
          >
            <span
              className="font-bold text-3xl md:text-4xl tracking-wider"
              style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
            >
              VV
            </span>
          </div>
        </div>

        {/* Company name */}
        <div ref={titleRef} style={{ opacity: 0 }}>
          <p
            className="text-2xl md:text-4xl font-semibold tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
          >
            Vision Ventures
          </p>
        </div>

        {/* Tagline */}
        <div ref={taglineRef} style={{ opacity: 0 }}>
          <p className="text-sm md:text-base tracking-widest font-light italic"
            style={{ color: "rgba(250,247,240,0.8)" }}>
            &ldquo;Your Vision Desired Land Finds Here&rdquo;
          </p>
        </div>

        {/* Caption */}
        <div ref={captionRef} style={{ opacity: 0 }}>
          <div className="w-12 h-px mx-auto mb-3" style={{ backgroundColor: "rgba(212,175,55,0.5)" }} />
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase"
            style={{ color: "rgba(212,175,55,0.7)" }}>
            Presenting Raj Nidhi Layout — Mysuru
          </p>
        </div>
      </div>

      {/* Split panels */}
      <div ref={panelLeftRef} className="panel-left" />
      <div ref={panelRightRef} className="panel-right" />

      {/* Skip button */}
      <button
        ref={skipRef}
        onClick={skip}
        className="absolute bottom-8 right-8 text-xs tracking-widest uppercase z-[10000] px-4 py-2 rounded transition-colors"
        style={{
          opacity: 0,
          border: "1px solid rgba(250,247,240,0.2)",
          color: "rgba(250,247,240,0.5)",
        }}
      >
        Skip Intro
      </button>
    </div>
  );
}
