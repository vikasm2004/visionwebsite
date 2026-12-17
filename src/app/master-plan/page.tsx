import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import MasterPlan from "@/components/sections/MasterPlan";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export const metadata: Metadata = {
  title: "Master Plan | Raj Nidhi Layout — Vision Ventures",
  description: "Interactive master plan of Raj Nidhi Layout. View all 22 residential plots, road layout, and plot availability.",
};

export default function MasterPlanPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Plot Layout</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">Master Plan</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>
        <MasterPlan />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
