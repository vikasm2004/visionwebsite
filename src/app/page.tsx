"use client";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectOverview from "@/components/sections/ProjectOverview";
import MasterPlan from "@/components/sections/MasterPlan";
import Amenities from "@/components/sections/Amenities";
import LocationMap from "@/components/sections/LocationMap";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";
import EnquiryForm from "@/components/sections/EnquiryForm";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectOverview />
          <MasterPlan />
          <Amenities />
          <LocationMap />
          <Gallery />

          {/* CTA Section */}
          <section className="py-20 bg-burgundy relative overflow-hidden">
            <div className="absolute inset-0 bg-radial-gold opacity-20 pointer-events-none" />
            <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
              <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Get In Touch</p>
              <h2 className="font-playfair text-4xl md:text-5xl text-ivory mb-4">
                Schedule Your Visit.<br />
                <span className="italic text-gold">Discover Your Future.</span>
              </h2>
              <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
              <p className="text-ivory/60 mb-8 text-sm leading-relaxed">
                Experience Raj Nidhi Layout in person. Our team will guide you through the project and answer all your questions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/book-visit"
                  className="bg-gold text-burgundy-dark font-semibold px-8 py-3.5 rounded text-sm tracking-wider uppercase hover:bg-gold-light transition-all">
                  Book a Site Visit
                </Link>
                <Link href="/contact"
                  className="border border-ivory/30 text-ivory px-8 py-3.5 rounded text-sm tracking-wider uppercase hover:bg-ivory/10 transition-all">
                  Contact Us
                </Link>
              </div>
            </div>
          </section>

          {/* Enquiry section */}
          <section className="py-20 bg-white">
            <div className="max-w-2xl mx-auto px-6">
              <div className="text-center mb-10">
                <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Quick Enquiry</p>
                <h2 className="font-playfair text-3xl text-burgundy mb-3">Send Us a Message</h2>
                <div className="w-10 h-0.5 bg-gold mx-auto" />
              </div>
              <EnquiryForm />
            </div>
          </section>
        </main>
        <Footer />
        <FloatingActions />
    </div>
  );
}
