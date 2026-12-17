import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";
import BookingForm from "@/components/sections/BookingForm";
import { Calendar, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Site Visit | Raj Nidhi Layout — Vision Ventures",
  description: "Schedule a site visit to Raj Nidhi Layout, Mysuru. Our team will guide you through the project.",
};

export default function BookVisitPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gold opacity-20 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Experience It Live</p>
            <h1 className="font-playfair text-4xl md:text-5xl text-ivory mb-3">
              Schedule Your Visit.
            </h1>
            <p className="font-playfair text-xl text-gold italic">Discover Your Future.</p>
            <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          </div>
        </div>

        <section className="py-20 bg-ivory">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Info */}
              <div>
                <h2 className="font-playfair text-3xl text-burgundy mb-4">Why Visit in Person?</h2>
                <div className="w-10 h-0.5 bg-gold mb-6" />
                <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                  Nothing compares to experiencing Raj Nidhi Layout firsthand. Walk the plots, see the road widths,
                  feel the surroundings, and understand the connectivity advantage.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    { icon: MapPin, text: "See the actual plot locations and surroundings" },
                    { icon: Calendar, text: "Meet our team and get all your questions answered" },
                    { icon: Phone, text: "Understand the legal documentation and approvals" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={14} className="text-gold" />
                      </div>
                      <p className="text-sm text-charcoal/70">{text}</p>
                    </div>
                  ))}
                </div>
                <div className="p-5 bg-burgundy-dark rounded-xl text-ivory">
                  <p className="text-xs text-gold/70 tracking-wider uppercase mb-2">Project Location</p>
                  <p className="text-sm leading-relaxed text-ivory/80">
                    Kanakadasanagar, Mysuru – 570022<br />
                    Near Mysore–Bangalore Expressway
                  </p>
                  <a href="https://maps.app.goo.gl/y3wMFU14RgQWBnXK6" target="_blank" rel="noopener noreferrer"
                    className="inline-block mt-3 text-gold text-xs hover:underline">
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Form */}
              <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm">
                <h3 className="font-playfair text-xl text-burgundy mb-5">Book Your Visit</h3>
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
