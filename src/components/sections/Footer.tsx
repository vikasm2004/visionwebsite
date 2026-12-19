"use client";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Raj Nidhi Layout", href: "/projects/raj-nidhi-layout" },
  { label: "Master Plan", href: "/master-plan" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Book a Visit", href: "/book-visit" },
];

export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-ivory">
      {/* Gold separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image src={logo} alt="Vision Ventures" width={52} height={52} className="invert brightness-90 sepia saturate-[3] hue-rotate-[5deg]" />
              <div>
                <p className="font-playfair text-ivory font-semibold tracking-wider">Vision Ventures</p>
                <p className="text-gold/50 text-[10px] tracking-widest uppercase">Mysuru</p>
              </div>
            </div>
            <p className="text-ivory/50 text-xs leading-relaxed italic mb-4">
              &ldquo;Your Vision Desired Land Finds Here&rdquo;
            </p>
            <p className="text-ivory/40 text-xs leading-relaxed">
              Premium residential plotted development in Mysuru, Karnataka.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-playfair text-gold text-sm mb-4 tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ivory/50 text-xs hover:text-gold transition-colors tracking-wide">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Project info */}
          <div>
            <h4 className="font-playfair text-gold text-sm mb-4 tracking-wider">Raj Nidhi Layout</h4>
            <ul className="space-y-2 text-xs text-ivory/50">
              <li>Project Area: 2 Acres 22 Guntas</li>
              <li>Total Plots: 22 Residential</li>
              <li>Main Road: 12 Metres</li>
              <li>Other Roads: 9 Metres</li>
              <li>Location: Mysuru, Karnataka</li>
            </ul>
            <a
              href="https://maps.app.goo.gl/y3wMFU14RgQWBnXK6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-4 text-gold/70 text-xs hover:text-gold transition-colors"
            >
              <MapPin size={11} /> View on Google Maps
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-gold text-sm mb-4 tracking-wider">Contact Us</h4>
            <div className="space-y-3 text-xs text-ivory/60">
              <div className="flex items-start gap-2">
                <MapPin size={12} className="text-gold mt-0.5 shrink-0" />
                <span>#22/21, Opp. Sara Farm, Shakthi Ganapathi Temple Road, Kanakadasanagar, Mysuru – 570022</span>
              </div>
              <a href="tel:+918147298603" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={12} className="text-gold" /> R. Manjunath: +91 81472 98603
              </a>
              <a href="tel:+918147298603" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={12} className="text-gold" /> B.C.M. Swamy: +91 81472 98603
              </a>
              <a href="tel:+918147298603" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={12} className="text-gold" /> Vinay M: +91 81472 98603
              </a>
              <a href="tel:+918147298603" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={12} className="text-gold" /> Office: +91 81472 98603
              </a>
              <a href="mailto:rmanjunath333@gmail.com" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail size={12} className="text-gold" /> rmanjunath333@gmail.com
              </a>
              <a
                href="https://wa.me/918147298603?text=Hi, I'm interested in Raj Nidhi Layout. Please share details."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <MessageCircle size={12} className="text-gold" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/30">
          <p>© 2025 Vision Ventures. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
