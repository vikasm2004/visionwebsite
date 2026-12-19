"use client";
import { useState, useEffect } from "react";
import { MessageCircle, Phone, Mail, ArrowUp, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NUMBER = "918147298603";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className={cn(
      "fixed bottom-6 right-4 z-40 flex flex-col items-end gap-2.5 transition-all duration-300",
      show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
    )}>
      {/* Expanded actions */}
      <div className={cn(
        "flex flex-col items-end gap-2.5 transition-all duration-300",
        open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        <a
          href={`https://wa.me/${NUMBER}?text=Hi, I'm interested in Raj Nidhi Layout. Please share details.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366] text-white pl-3 pr-4 h-11 rounded-full shadow-lg hover:scale-105 transition-transform text-sm font-medium"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <a
          href={`tel:+${NUMBER}`}
          className="flex items-center gap-2 bg-burgundy text-ivory pl-3 pr-4 h-11 rounded-full shadow-lg hover:scale-105 transition-transform text-sm font-medium"
        >
          <Phone size={18} /> Call Now
        </a>
        <a
          href="mailto:rmanjunath333@gmail.com"
          className="flex items-center gap-2 bg-gold text-burgundy-dark pl-3 pr-4 h-11 rounded-full shadow-lg hover:scale-105 transition-transform text-sm font-medium"
        >
          <Mail size={18} /> Email
        </a>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Contact options"
        className="w-13 h-13 rounded-full bg-burgundy text-ivory flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300"
      >
        {open ? <X size={20} /> : <Phone size={20} />}
      </button>

      {/* Scroll to top */}
      <button
        onClick={scrollTop}
        aria-label="Scroll to top"
        className="w-11 h-11 rounded-full bg-charcoal/80 text-ivory flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
