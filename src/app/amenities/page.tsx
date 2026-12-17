import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Amenities from "@/components/sections/Amenities";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export const metadata: Metadata = {
  title: "Amenities | Raj Nidhi Layout — Vision Ventures",
  description: "Infrastructure and amenities at Raj Nidhi Layout — underground cable, asphalt roads, UGD, green parks, avenue plantation, and concrete drains.",
};

export default function AmenitiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Infrastructure</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">Amenities</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>
        <Amenities />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
