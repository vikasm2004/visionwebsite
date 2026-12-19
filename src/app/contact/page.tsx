import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";
import EnquiryForm from "@/components/sections/EnquiryForm";
import { Phone, Mail, MapPin, MessageCircle, Navigation } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Vision Ventures — Raj Nidhi Layout Mysuru",
  description: "Contact Vision Ventures for enquiries about Raj Nidhi Layout. Call, WhatsApp, or visit our office in Mysuru.",
};

const contacts = [
  { name: "R. Manjunath", phone: "+91 81472 98603", tel: "+918147298603" },
  { name: "B.C.M. Swamy", phone: "+91 81472 98603", tel: "+918147298603" },
  { name: "Vinay M", phone: "+91 81472 98603", tel: "+918147298603" },
  { name: "Office", phone: "+91 81472 98603", tel: "+918147298603" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="bg-burgundy-dark py-16 text-center">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3">Reach Us</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-ivory">Contact Us</h1>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <section className="py-20 bg-ivory">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact info */}
              <div>
                <h2 className="font-playfair text-3xl text-burgundy mb-6">Get In Touch</h2>
                <div className="w-10 h-0.5 bg-gold mb-8" />

                {/* Team contacts */}
                <div className="space-y-4 mb-8">
                  {contacts.map((c) => (
                    <div key={c.name} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gold/15 hover:border-gold/40 transition-colors">
                      <div>
                        <p className="text-xs text-charcoal/50 mb-0.5">{c.name}</p>
                        <a href={`tel:${c.tel}`} className="text-burgundy font-semibold hover:text-gold transition-colors">
                          {c.phone}
                        </a>
                      </div>
                      <div className="flex gap-2">
                        <a href={`tel:${c.tel}`}
                          className="w-9 h-9 rounded-full bg-burgundy/10 flex items-center justify-center hover:bg-burgundy hover:text-ivory transition-colors text-burgundy">
                          <Phone size={14} />
                        </a>
                        {c.name === "R. Manjunath" && (
                          <a href={`https://wa.me/918147298603`} target="_blank" rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full bg-[#25D366]/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors text-[#25D366]">
                            <MessageCircle size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Email */}
                <div className="space-y-2 mb-8">
                  <a href="mailto:rmanjunath333@gmail.com"
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gold/15 hover:border-gold/40 transition-colors group">
                    <Mail size={16} className="text-gold" />
                    <span className="text-sm text-charcoal/70 group-hover:text-charcoal">rmanjunath333@gmail.com</span>
                  </a>
                  <a href="mailto:vikasm7779@gmail.com"
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gold/15 hover:border-gold/40 transition-colors group">
                    <Mail size={16} className="text-gold" />
                    <span className="text-sm text-charcoal/70 group-hover:text-charcoal">vikasm7779@gmail.com</span>
                  </a>
                </div>

                {/* Address */}
                <div className="p-5 bg-white rounded-xl border border-gold/15">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-charcoal mb-1">Office Address</p>
                      <p className="text-sm text-charcoal/60 leading-relaxed">
                        #22/21, Opposite to Sara Farm,<br />
                        Shakthi Ganapathi Temple Road,<br />
                        Kanakadasanagar, Mysuru – 570022
                      </p>
                    </div>
                  </div>
                  <a href="https://maps.app.goo.gl/y3wMFU14RgQWBnXK6" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-burgundy text-xs hover:text-gold transition-colors">
                    <Navigation size={12} /> Get Directions
                  </a>
                </div>
              </div>

              {/* Enquiry form */}
              <div>
                <h2 className="font-playfair text-3xl text-burgundy mb-6">Send an Enquiry</h2>
                <div className="w-10 h-0.5 bg-gold mb-8" />
                <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm">
                  <EnquiryForm />
                </div>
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
