"use client";

import { useState } from "react";

type FormData = {
  name: string; email: string; college: string; gradYear: string;
  tiktok: string; instagram: string; videoUrl: string;
  experienced: boolean | null; pitch: string;
};

const EMPTY: FormData = {
  name: "", email: "", college: "", gradYear: "",
  tiktok: "", instagram: "", videoUrl: "",
  experienced: null, pitch: "",
};

const STEPS = ["Who are you?", "Your content", "The pitch"];

function theme(light: boolean) {
  if (light) return {
    ink:       "#FEF2F5",
    muted:     "rgba(254,242,245,0.6)",
    border:    "rgba(254,242,245,0.3)",
    accent:    "#FEF2F5",
    selBg:     "rgba(254,242,245,0.2)",
    btnBg:     "rgba(254,242,245,0.18)",
    btnText:   "#FEF2F5",
    hoverBg:   "rgba(254,242,245,0.3)",
    errorCol:  "rgba(254,242,245,0.8)",
  };
  return {
    ink:       "#FFFFFF",
    muted:     "rgba(255,255,255,0.4)",
    border:    "rgba(255,255,255,0.15)",
    accent:    "#F593B5",
    selBg:     "rgba(245,147,181,0.1)",
    btnBg:     "#F593B5",
    btnText:   "#FFFFFF",
    hoverBg:   "transparent",
    errorCol:  "#F593B5",
  };
}

export default function ApplicationForm({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const c = theme(variant === "light");
  const [step, setStep]           = useState(0);
  const [form, setForm]           = useState<FormData>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone]           = useState(false);
  const [error, setError]         = useState("");

  function upd<K extends keyof FormData>(k: K, v: FormData[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function canProceed() {
    if (step === 0) return form.name && form.email && form.college && form.gradYear;
    if (step === 1) return !!form.videoUrl;
    if (step === 2) return form.experienced !== null && form.pitch.length >= 20;
    return false;
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setDone(true);
    } catch {
      setError("Something went wrong. Try again.");
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="py-10 max-w-md">
        <div className="text-5xl mb-5">💋</div>
        <h3 className="font-black text-3xl mb-3" style={{ color: c.ink }}>You&apos;re in the mix.</h3>
        <p className="text-sm" style={{ color: c.muted }}>We&apos;ll be in touch by May 28 if you&apos;re selected.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md">
      {/* step indicators */}
      <div className="flex gap-3 mb-10">
        {STEPS.map((s, i) => (
          <div key={i} className="flex-1">
            <div className="h-px transition-colors duration-300" style={{ background: i <= step ? c.accent : c.border }} />
            <div className="font-mono text-[9px] mt-1.5 uppercase tracking-widest transition-colors" style={{ color: i === step ? c.accent : c.muted }}>
              {s}
            </div>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <Field label="Full Name *"           value={form.name}     onChange={(v)=>upd("name",v)}     placeholder="Jane Doe"           c={c} />
          <Field label="Email *"               value={form.email}    onChange={(v)=>upd("email",v)}    placeholder="you@college.edu"    c={c} type="email" />
          <Field label="College / University *" value={form.college}  onChange={(v)=>upd("college",v)}  placeholder="UCLA"              c={c} />
          <Field label="Graduation Year *"     value={form.gradYear} onChange={(v)=>upd("gradYear",v)} placeholder="2025 or 2026"       c={c} type="number" />
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <Field label="TikTok Handle"                    value={form.tiktok}    onChange={(v)=>upd("tiktok",v)}    placeholder="@yourhandle"        c={c} />
          <Field label="Instagram Handle"                 value={form.instagram} onChange={(v)=>upd("instagram",v)} placeholder="@yourhandle"        c={c} />
          <Field label="Link to a video you're proud of *" value={form.videoUrl}  onChange={(v)=>upd("videoUrl",v)}  placeholder="TikTok or Reels URL" c={c} />
          <p className="text-xs leading-relaxed" style={{ color: c.muted }}>
            Doesn&apos;t need to be about Ditto — just show us how you think on camera.
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-7">
          <div>
            <label className="block font-mono text-[9px] uppercase tracking-widest mb-3" style={{ color: c.muted }}>
              Have you experienced a Ditto Wednesday? *
            </label>
            <div className="flex gap-3">
              {([true, false] as const).map((val) => (
                <button
                  key={String(val)}
                  onClick={() => upd("experienced", val)}
                  className="flex-1 py-3 font-mono text-sm border-2 transition-all"
                  style={{
                    borderColor: form.experienced === val ? c.accent : c.border,
                    background:  form.experienced === val ? c.selBg  : "transparent",
                    color:       form.experienced === val ? c.accent : c.muted,
                  }}
                >
                  {val ? "Yes! 💌" : "Not yet"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[9px] uppercase tracking-widest mb-2" style={{ color: c.muted }}>
              Pitch one Ditto video idea *{" "}
              <span className="normal-case opacity-50">(no need to film it)</span>
            </label>
            <textarea
              value={form.pitch}
              onChange={(e) => upd("pitch", e.target.value)}
              placeholder="Describe the concept, the hook, and why you think it would work..."
              rows={5}
              maxLength={600}
              className="w-full bg-transparent border-2 text-sm resize-none focus:outline-none transition-colors placeholder:opacity-30"
              style={{ borderColor: form.pitch.length > 0 ? c.accent : c.border, color: c.ink, padding: "12px 16px" }}
            />
            <div className="text-right font-mono text-[9px] mt-1 opacity-30" style={{ color: c.ink }}>
              {form.pitch.length}/600
            </div>
          </div>
        </div>
      )}

      {/* nav buttons */}
      <div className="flex gap-3 mt-8">
        {step > 0 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="px-6 py-3 font-mono text-xs border-2 transition-colors"
            style={{ borderColor: c.border, color: c.muted }}
          >
            ← Back
          </button>
        )}
        <button
          onClick={step < 2 ? () => setStep((s) => s + 1) : submit}
          disabled={!canProceed() || submitting}
          className="flex-1 py-3 font-mono text-xs font-bold border-2 transition-all disabled:opacity-25"
          style={{ borderColor: c.accent, background: c.btnBg, color: c.btnText }}
        >
          {step < 2 ? "Next →" : submitting ? "Sending..." : "Submit Application 💋"}
        </button>
      </div>

      {error && <p className="mt-3 font-mono text-xs" style={{ color: c.errorCol }}>{error}</p>}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", c }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string;
  c: ReturnType<typeof theme>;
}) {
  return (
    <div>
      <label className="block font-mono text-[9px] uppercase tracking-widest mb-1.5" style={{ color: c.muted }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-2 px-4 py-3 text-sm focus:outline-none transition-colors placeholder:opacity-30"
        style={{ borderColor: value ? c.accent : c.border, color: c.ink }}
        onFocus={(e) => (e.currentTarget.style.borderColor = c.accent)}
        onBlur={(e)  => (e.currentTarget.style.borderColor = value ? c.accent : c.border)}
      />
    </div>
  );
}
