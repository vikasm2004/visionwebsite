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

export default function NavbarLight() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const active = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight - 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  if (!visible) return null;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          backgroundColor: "#FAF7F0",
          borderBottom: "1px solid rgba(212,175,55,0.20)",
          boxShadow: "0 2px 20px rgba(57,9,21,0.08)",
          backdropFilter: "blur(8px)",
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 24px", height: 80, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", flexShrink: 0, textDecoration: "none" }}>
            <Image src={logo} alt="Vision Ventures" width={120} height={48} style={{ width: "auto", height: 48, objectFit: "contain" }} priority />
          </Link>

          {/* Desktop links */}
          <ul style={{ display: "flex", alignItems: "center", listStyle: "none", margin: 0, padding: 0, flex: 1, justifyContent: "center" }} className="nl-desktop-nav">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nl-link" data-active={active === l.href ? "true" : "false"}>
                  {l.label.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }} className="nl-desktop-cta">
            <a href="tel:+91918147298603" className="nl-phone">
              <Phone size={13} strokeWidth={2} /> +91 81472 98603
            </a>
            <Link href="/contact" className="nl-cta-btn">Enquire Now</Link>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="nl-hamburger">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Backdrop */}
      <div onClick={close} style={{ position: "fixed", inset: 0, zIndex: 48, backgroundColor: "rgba(0,0,0,0.5)", opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none", transition: "opacity 0.3s ease" }} />

      {/* Mobile drawer */}
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 49, width: 300, backgroundColor: "#FAF7F0", transform: open ? "translateX(0)" : "translateX(100%)", transition: "transform 0.3s ease", display: "flex", flexDirection: "column", paddingTop: 80, paddingBottom: 32, paddingLeft: 24, paddingRight: 24, overflowY: "auto" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {links.map((l) => (
            <li key={l.href} style={{ borderBottom: "1px solid rgba(212,175,55,0.15)" }}>
              <Link href={l.href} onClick={close} style={{ display: "block", padding: "14px 0", color: active === l.href ? "#B89027" : "#390915", fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textDecoration: "none", textTransform: "uppercase" }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12, paddingTop: 24 }}>
          <a href="tel:+91918147298603" style={{ display: "flex", alignItems: "center", gap: 8, color: "#390915", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>
            <Phone size={15} /> +91 81472 98603
          </a>
          <Link href="/contact" onClick={close} style={{ backgroundColor: "#D4AF37", color: "#390915", fontSize: 13, fontWeight: 700, textAlign: "center", padding: "13px 0", borderRadius: 4, textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Enquire Now
          </Link>
        </div>
      </div>

      <style>{`
        .nl-desktop-nav { display: flex !important; }
        .nl-desktop-cta { display: flex !important; }
        .nl-hamburger { display: none !important; background: none; border: none; cursor: pointer; padding: 8px; color: #390915; }

        .nl-link {
          display: block;
          padding: 6px 13px;
          color: #390915;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-decoration: none;
          position: relative;
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .nl-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 13px; right: 13px;
          height: 1.5px;
          background: #B89027;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.25s ease;
        }
        .nl-link:hover { color: #B89027; }
        .nl-link:hover::after { transform: scaleX(1); }
        .nl-link[data-active="true"] { color: #B89027; }
        .nl-link[data-active="true"]::after { transform: scaleX(1); }

        .nl-phone {
          display: flex; align-items: center; gap: 6px;
          color: #390915; font-size: 13px; font-weight: 500;
          text-decoration: none; white-space: nowrap;
          transition: color 0.2s ease;
        }
        .nl-phone:hover { color: #B89027; }

        .nl-cta-btn {
          background-color: #D4AF37; color: #390915;
          font-size: 12px; font-weight: 700;
          letter-spacing: 0.08em; padding: 10px 20px;
          border-radius: 4px; text-decoration: none;
          white-space: nowrap; text-transform: uppercase;
          transition: background-color 0.2s ease;
        }
        .nl-cta-btn:hover { background-color: #E8C84A; }

        @media (max-width: 1023px) {
          .nl-desktop-nav { display: none !important; }
          .nl-desktop-cta { display: none !important; }
          .nl-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
