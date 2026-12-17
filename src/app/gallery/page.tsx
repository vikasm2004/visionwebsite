import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export const metadata: Metadata = {
  title: "Gallery | Raj Nidhi Layout — Vision Ventures",
  description: "View project visuals, renders, and location imagery of Raj Nidhi Layout by Vision Ventures, Mysuru.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Visuals</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">Gallery</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>
        <Gallery />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
