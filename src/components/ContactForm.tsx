"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck, Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    practice_name: "",
    topic: "Medical Billing & RCM",
    message: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send message.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-ice border border-teal/40 p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-teal/15 text-teal flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-navy">Message Sent Successfully</h3>
        <p className="mt-2 text-sm text-slate-body max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to PayerMD. Our support team typically responds within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({
              full_name: "",
              email: "",
              phone: "",
              practice_name: "",
              topic: "Medical Billing & RCM",
              message: "",
            });
          }}
          className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-mist bg-white text-sm font-semibold text-navy hover:border-cobalt cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-navy mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-navy mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@practice.com"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold text-navy mb-1.5">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(555) 234-5678"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
        <div>
          <label htmlFor="contact-practice" className="block text-xs font-bold text-navy mb-1.5">
            Practice Name
          </label>
          <input
            id="contact-practice"
            type="text"
            value={form.practice_name}
            onChange={(e) => setForm({ ...form, practice_name: e.target.value })}
            placeholder="Optional"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-xs font-bold text-navy mb-1.5">
          How can we help?
        </label>
        <select
          id="contact-topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
        >
          <option value="Medical Billing & RCM">Medical Billing &amp; RCM</option>
          <option value="Denial Management & A/R Recovery">Denial Management &amp; A/R Recovery</option>
          <option value="Credentialing & Payer Enrollment">Credentialing &amp; Payer Enrollment</option>
          <option value="Specialty Billing Inquiry">Specialty Billing Inquiry</option>
          <option value="General Support">General Support</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-navy mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your practice and how our billing team can help..."
          className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600 font-medium" role="alert">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-teal hover:bg-teal-deep disabled:opacity-60 text-white font-semibold text-base shadow-md transition-colors cursor-pointer min-h-[52px]"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-slate-body text-center pt-1">
        <ShieldCheck className="w-4 h-4 text-teal shrink-0" />
        <span>Your information is secure and HIPAA-compliant.</span>
      </p>
    </form>
  );
}

