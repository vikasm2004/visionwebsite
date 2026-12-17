"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useRef, useEffect } from "react";
import { Calendar, CheckCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  visit_date: z.string().min(1, "Please select a date"),
  visit_time: z.string().min(1, "Please select a time"),
  plot_number: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const todayRef = useRef("");

  useEffect(() => {
    todayRef.current = new Date().toISOString().split("T")[0];
  }, []);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/book-visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error ?? `Error ${res.status}`);
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <CheckCircle size={48} className="text-forest" />
        <h3 className="font-playfair text-2xl text-burgundy">Request Received!</h3>
        <p className="text-charcoal/60 text-sm max-w-xs">
          Your site visit request has been submitted. Our team will confirm your visit shortly.
          Visit confirmation is subject to staff availability.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Full Name *</label>
          <input {...register("name")} placeholder="Your full name"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Mobile Number *</label>
          <input {...register("mobile")} placeholder="10-digit mobile" type="tel"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white" />
          {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Email Address</label>
        <input {...register("email")} placeholder="your@email.com" type="email"
          className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Preferred Date *</label>
          <input {...register("visit_date")} type="date" min={todayRef.current}
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white" />
          {errors.visit_date && <p className="text-red-500 text-xs mt-1">{errors.visit_date.message}</p>}
        </div>
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Preferred Time *</label>
          <select {...register("visit_time")}
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white">
            <option value="">Select time</option>
            <option>9:00 AM – 11:00 AM</option>
            <option>11:00 AM – 1:00 PM</option>
            <option>2:00 PM – 4:00 PM</option>
            <option>4:00 PM – 6:00 PM</option>
          </select>
          {errors.visit_time && <p className="text-red-500 text-xs mt-1">{errors.visit_time.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Interested Plot (optional)</label>
        <input {...register("plot_number")} placeholder="e.g. Plot 5"
          className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white" />
      </div>

      <div>
        <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Additional Message</label>
        <textarea {...register("message")} rows={3} placeholder="Any questions or requirements..."
          className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white resize-none" />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button type="submit" disabled={loading}
        className="w-full bg-gold text-burgundy-dark py-3.5 rounded-lg text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-gold-light transition-colors disabled:opacity-60">
        {loading ? "Submitting..." : <><Calendar size={14} /> Schedule My Visit</>}
      </button>

      <p className="text-xs text-charcoal/40 text-center">
        * Visit confirmation is subject to staff approval. We will contact you to confirm.
      </p>
    </form>
  );
}
