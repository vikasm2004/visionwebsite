"use client";
import { useState, useEffect } from "react";
import { MessageCircle, Phone, Mail, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className={cn(
      "fixed bottom-6 right-4 z-40 flex flex-col gap-2.5 transition-all duration-300",
      show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
    )}>
      <a
        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "91918147298603"}?text=Hi, I'm interested in Raj Nidhi Layout. Please share details.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle size={18} />
      </a>
      <a
        href="tel:+91918147298603"
        aria-label="Call"
        className="w-11 h-11 rounded-full bg-burgundy text-ivory flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <Phone size={18} />
      </a>
      <a
        href="mailto:rmanjunath333@gmail.com"
        aria-label="Email"
        className="w-11 h-11 rounded-full bg-gold text-burgundy-dark flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <Mail size={18} />
      </a>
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
