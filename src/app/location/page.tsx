import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import LocationMap from "@/components/sections/LocationMap";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export const metadata: Metadata = {
  title: "Location | Raj Nidhi Layout — Vision Ventures",
  description: "Raj Nidhi Layout is located in Mysuru near the Mysore–Bangalore Expressway. View nearby landmarks and get directions.",
};

export default function LocationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Connectivity</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">Location</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>
        <LocationMap />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
