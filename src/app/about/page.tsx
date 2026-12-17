import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export const metadata: Metadata = {
  title: "About Vision Ventures | Mysuru Real Estate",
  description: "Learn about Vision Ventures — a real estate development and marketing organization in Mysuru, Karnataka.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Who We Are</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">About Vision Ventures</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>
        <AboutSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
