"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Navigation } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const landmarks = [
  { name: "Payana Car Museum", dist: "0.5 km", icon: "🏛️" },
  { name: "Mysore–Bangalore Expressway", dist: "0.0 km*", icon: "🛣️" },
  { name: "Mysore–Kushalnagar Expressway", dist: "0.5 km", icon: "🛣️" },
  { name: "Brigade Villa Plots", dist: "0.5 km", icon: "🏘️" },
  { name: "MIT College", dist: "4.5 km", icon: "🎓" },
  { name: "Manipal Hospital", dist: "5 km", icon: "🏥" },
  { name: "Narayana Multispeciality Hospital", dist: "6 km", icon: "🏥" },
  { name: "JSS Dental College", dist: "8 km", icon: "🦷" },
  { name: "Banni Mantapa", dist: "10 km", icon: "🏟️" },
];

export default function LocationMap() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".loc-anim",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="location" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="loc-anim opacity-0 text-gold text-xs tracking-[0.4em] uppercase mb-3">Connectivity</p>
          <h2 className="loc-anim opacity-0 font-playfair text-4xl md:text-5xl text-burgundy mb-3">
            Well Connected.<br />
            <span className="italic text-burgundy/70">Well Positioned.</span>
          </h2>
          <div className="loc-anim opacity-0 w-12 h-0.5 bg-gold mx-auto mb-4" />
          <p className="loc-anim opacity-0 text-charcoal/60 max-w-xl mx-auto text-sm">
            Discover the advantage of a connected location — right on the Mysore–Bangalore Expressway corridor.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map embed */}
          <div className="loc-anim opacity-0 rounded-2xl overflow-hidden shadow-lg border border-gold/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.0!2d76.6!3d12.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE4JzAwLjAiTiA3NsKwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Raj Nidhi Layout Location"
            />
            <div className="p-4 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-charcoal/70">
                <MapPin size={14} className="text-burgundy" />
                <span>Kanakadasanagar, Mysuru – 570022</span>
              </div>
              <a
                href="https://maps.app.goo.gl/y3wMFU14RgQWBnXK6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-burgundy text-ivory text-xs px-4 py-2 rounded hover:bg-burgundy-dark transition-colors"
              >
                <Navigation size={12} /> Get Directions
              </a>
            </div>
          </div>

          {/* Landmarks */}
          <div>
            <h3 className="loc-anim opacity-0 font-playfair text-xl text-burgundy mb-5">Nearby Landmarks</h3>
            <div className="space-y-2">
              {landmarks.map((lm) => (
                <div
                  key={lm.name}
                  className="loc-anim opacity-0 flex items-center justify-between p-3.5 rounded-lg border border-gold/15 bg-white hover:border-gold/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{lm.icon}</span>
                    <span className="text-sm text-charcoal/80 group-hover:text-charcoal transition-colors">{lm.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full">{lm.dist}</span>
                </div>
              ))}
            </div>
            <p className="loc-anim opacity-0 text-xs text-charcoal/40 mt-3">
              * Distances are approximate as stated in the project brochure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
