"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck, ArrowRight } from "lucide-react";

const SPECIALTY_OPTIONS = [
  "Behavioral Health",
  "Cardiology",
  "Gastroenterology",
  "Internal Medicine",
  "Neurology",
  "Oncology",
  "Pain Management",
  "Pediatrics",
  "Physical Therapy",
  "Primary Care",
  "Psychiatry",
  "Pulmonology",
  "Speech Therapy",
  "Urgent Care",
  "Multi-Specialty / Other",
];

export function DemoForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    practice_name: "",
    specialty: "Primary Care",
    provider_count: "2-5 Providers",
    ehr_system: "",
    notes: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit request.");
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
        <h3 className="text-xl font-bold text-navy">Consultation Request Received</h3>
        <p className="mt-2 text-sm text-slate-body max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-navy">{form.full_name}</strong>. A dedicated PayerMD billing manager will reach out within one business day to schedule your personalized RCM walkthrough.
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
              specialty: "Primary Care",
              provider_count: "2-5 Providers",
              ehr_system: "",
              notes: "",
            });
          }}
          className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-mist bg-white text-sm font-semibold text-navy hover:border-cobalt cursor-pointer"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-name" className="block text-xs font-bold text-navy mb-1.5">
            Full Name *
          </label>
          <input
            id="demo-name"
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Dr. Sarah Jenkins"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
        <div>
          <label htmlFor="demo-email" className="block text-xs font-bold text-navy mb-1.5">
            Work Email *
          </label>
          <input
            id="demo-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="sarah@practice.com"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-phone" className="block text-xs font-bold text-navy mb-1.5">
            Phone Number
          </label>
          <input
            id="demo-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(555) 234-5678"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
        <div>
          <label htmlFor="demo-practice" className="block text-xs font-bold text-navy mb-1.5">
            Practice / Clinic Name *
          </label>
          <input
            id="demo-practice"
            type="text"
            required
            value={form.practice_name}
            onChange={(e) => setForm({ ...form, practice_name: e.target.value })}
            placeholder="Summit Health Partners"
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-specialty" className="block text-xs font-bold text-navy mb-1.5">
            Primary Specialty
          </label>
          <select
            id="demo-specialty"
            value={form.specialty}
            onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          >
            {SPECIALTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="demo-providers" className="block text-xs font-bold text-navy mb-1.5">
            Number of Providers
          </label>
          <select
            id="demo-providers"
            value={form.provider_count}
            onChange={(e) => setForm({ ...form, provider_count: e.target.value })}
            className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
          >
            <option value="1 Provider (Solo)">1 Provider (Solo)</option>
            <option value="2-5 Providers">2–5 Providers</option>
            <option value="6-15 Providers">6–15 Providers</option>
            <option value="16+ Providers / Enterprise">16+ Providers / Enterprise</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="demo-ehr" className="block text-xs font-bold text-navy mb-1.5">
          Current EHR / Practice Management System
        </label>
        <input
          id="demo-ehr"
          type="text"
          value={form.ehr_system}
          onChange={(e) => setForm({ ...form, ehr_system: e.target.value })}
          placeholder="e.g., Athenahealth, eClinicalWorks, AdvancedMD, SimplePractice"
          className="w-full rounded-xl border border-mist bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-body/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/15"
        />
      </div>

      <div>
        <label htmlFor="demo-notes" className="block text-xs font-bold text-navy mb-1.5">
          Top Billing Priorities (Optional)
        </label>
        <textarea
          id="demo-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Tell us about claim denials, aging A/R, credentialing, or coding bottlenecks..."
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
            <span>Scheduling...</span>
          </>
        ) : (
          <>
            <span>Schedule My Free RCM Demo</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-slate-body text-center pt-1">
        <ShieldCheck className="w-4 h-4 text-teal shrink-0" />
        <span>Your information is secure and HIPAA-compliant. We never share your data.</span>
      </p>
    </form>
  );
}

