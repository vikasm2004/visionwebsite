"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  plot_number: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  defaultPlot?: string;
}

export default function EnquiryForm({ defaultPlot }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { plot_number: defaultPlot ?? "" },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");

      // Send email notification via EmailJS (non-blocking)
      emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.name,
          name: data.name,
          from_email: data.email || "Not provided",
          email: data.email || "Not provided",
          phone: data.mobile,
          mobile: data.mobile,
          project_name: "Raj Nidhi Layout",
          plot_number: data.plot_number || "Not specified",
          message: data.message || "No message",
          reply_to: data.email || "",
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      ).then((r) => console.log("EmailJS ok:", r.status, r.text)).catch((e) => console.error("EmailJS err:", JSON.stringify(e), e.text, e.status));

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
        <h3 className="font-playfair text-2xl text-burgundy">Thank You!</h3>
        <p className="text-charcoal/60 text-sm max-w-xs">
          Your enquiry has been received. Our team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Full Name *</label>
          <input
            {...register("name")}
            placeholder="Your full name"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Mobile Number *</label>
          <input
            {...register("mobile")}
            placeholder="10-digit mobile number"
            type="tel"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white"
          />
          {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Email Address</label>
          <input
            {...register("email")}
            placeholder="your@email.com"
            type="email"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Interested Plot</label>
          <input
            {...register("plot_number")}
            placeholder="e.g. Plot 5 (optional)"
            className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-charcoal/60 mb-1.5 tracking-wider uppercase">Message</label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="Any specific requirements or questions..."
          className="w-full border border-gold/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold bg-white resize-none"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-burgundy text-ivory py-3.5 rounded-lg text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-burgundy-dark transition-colors disabled:opacity-60"
      >
        {loading ? "Sending..." : <><Send size={14} /> Send Enquiry</>}
      </button>
    </form>
  );
}
