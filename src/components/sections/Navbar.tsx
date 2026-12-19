"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects/raj-nidhi-layout" },
  { label: "Amenities", href: "/amenities" },
  { label: "Master Plan", href: "/master-plan" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const active = usePathname();
  const isHomePage = active === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const pastHero = !isHomePage || scrolledPastHero;

  useEffect(() => {
    if (!isHomePage) return;
    const onScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight - 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomePage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const isHero = !pastHero;
  const navBg = isHero ? "transparent" : "#FAF7F0";
  const linkColor = (href: string) => {
    const isActive = active === href;
    if (isHero) return isActive ? "#D4AF37" : "rgba(250,247,240,0.92)";
    return isActive || hovered === href ? "#B89027" : "#390915";
  };

  return (
    <>
      {/* ── NAV BAR ── */}
      <nav suppressHydrationWarning style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: navBg,
        borderBottom: isHero ? "none" : "1px solid rgba(212,175,55,0.20)",
        boxShadow: isHero ? "none" : "0 2px 20px rgba(57,9,21,0.08)",
        transition: "background-color 0.4s ease, box-shadow 0.3s ease",
      }}>
        <div style={{
          maxWidth: 1440, margin: "0 auto", height: 88,
          padding: "0 32px",
          display: "grid",
          gridTemplateColumns: "200px 1fr 260px",
          alignItems: "center",
          gap: 16,
        }}>

          {/* LEFT — Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
            <Image
              src={logo}
              alt="Vision Ventures"
              width={140}
              height={56}
              style={{
                width: "auto", height: 56, objectFit: "contain",
                filter: isHero ? "invert(1) brightness(0.95) sepia(1) saturate(2) hue-rotate(5deg)" : "none",
                transition: "filter 0.4s ease",
              }}
              priority
            />
          </Link>

          {/* CENTER — Nav links (desktop) */}
          <ul style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            flexWrap: "nowrap", gap: 4,
            listStyle: "none", margin: 0, padding: 0,
          }} className="vv-desktop-links">
            {links.map((l) => (
              <li key={l.href} style={{ flexShrink: 0 }}>
                <Link
                  href={l.href}
                  onMouseEnter={() => setHovered(l.href)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    display: "block",
                    padding: "6px 11px",
                    color: linkColor(l.href),
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: "color 0.2s ease",
                    position: "relative",
                  }}
                >
                  {l.label.toUpperCase()}
                  {/* underline */}
                  <span style={{
                    position: "absolute", bottom: 0, left: 11, right: 11,
                    height: 1.5,
                    backgroundColor: "#B89027",
                    transform: (active === l.href || hovered === l.href) ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "center",
                    transition: "transform 0.25s ease",
                    display: "block",
                  }} />
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT — Phone + CTA (desktop) */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "flex-end",
            gap: 14, flexShrink: 0,
          }} className="vv-desktop-cta">
            <a
              href="tel:+91918147298603"
              style={{
                display: "flex", alignItems: "center", gap: 5,
                color: isHero ? "rgba(250,247,240,0.85)" : "#390915",
                fontSize: 12, fontWeight: 500,
                textDecoration: "none", whiteSpace: "nowrap",
                transition: "color 0.2s ease",
              }}
            >
              <Phone size={12} strokeWidth={2} />
              +91 81472 98603
            </a>
            <Link
              href="/contact"
              style={{
                backgroundColor: "#D4AF37", color: "#390915",
                fontSize: 11.5, fontWeight: 700,
                letterSpacing: "0.08em", padding: "9px 18px",
                borderRadius: 4, textDecoration: "none",
                whiteSpace: "nowrap", textTransform: "uppercase",
              }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Hamburger (mobile only — hidden via CSS) */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="vv-hamburger"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8, color: isHero ? "#FAF7F0" : "#390915" }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ── MOBILE BACKDROP ── */}
      <div
        onClick={close}
        style={{
          position: "fixed", inset: 0, zIndex: 48,
          backgroundColor: "rgba(0,0,0,0.5)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* ── MOBILE DRAWER ── */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 49,
        width: 300, backgroundColor: "#FAF7F0",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s ease",
        display: "flex", flexDirection: "column",
        paddingTop: 88, paddingBottom: 32, paddingLeft: 24, paddingRight: 24,
        overflowY: "auto",
      }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {links.map((l) => (
            <li key={l.href} style={{ borderBottom: "1px solid rgba(212,175,55,0.15)" }}>
              <Link
                href={l.href}
                onClick={close}
                style={{
                  display: "block", padding: "14px 0",
                  color: active === l.href ? "#B89027" : "#390915",
                  fontSize: 13, fontWeight: 600,
                  letterSpacing: "0.06em", textDecoration: "none", textTransform: "uppercase",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12, paddingTop: 24 }}>
          <a href="tel:+91918147298603" style={{ display: "flex", alignItems: "center", gap: 8, color: "#390915", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>
            <Phone size={15} /> +91 81472 98603
          </a>
          <Link
            href="/contact"
            onClick={close}
            style={{ backgroundColor: "#D4AF37", color: "#390915", fontSize: 13, fontWeight: 700, textAlign: "center", padding: "13px 0", borderRadius: 4, textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase" }}
          >
            Enquire Now
          </Link>
        </div>
      </div>

      {/* ── RESPONSIVE RULES — scoped class names to avoid conflicts ── */}
      <style>{`
        .vv-desktop-links { display: flex !important; }
        .vv-desktop-cta   { display: flex !important; }
        .vv-hamburger      { display: none !important; }

        @media (max-width: 1023px) {
          .vv-desktop-links { display: none !important; }
          .vv-desktop-cta   { display: none !important; }
          .vv-hamburger      { display: flex !important; }
          nav > div[style] {
            grid-template-columns: 1fr auto !important;
          }
        }
      `}</style>
    </>
  );
}
