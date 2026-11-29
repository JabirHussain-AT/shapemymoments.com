"use client";

import { useRef, useState } from "react";
import { X, ChevronRight, Mic, MicOff, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { DISTRICTS } from "@/lib/locations";
import { EVENT_SERVICES } from "@/types";

const EVENT_OPTIONS = [
  "Birthday", "Wedding", "Engagement", "Anniversary",
  "Baby Shower", "Proposal", "Surprise", "Corporate", "Honeymoon", "Other",
];

const BUDGET_OPTIONS = [
  { label: "Under 10,000", value: "10000" },
  { label: "10,000 – 25,000", value: "25000" },
  { label: "25,000 – 50,000", value: "50000" },
  { label: "50,000 – 1,00,000", value: "100000" },
  { label: "Above 1,00,000", value: "200000" },
];

type Form = {
  location: string;
  eventType: string;
  services: string[];
  budget: string;
  vision: string;
  name: string;
  phone: string;
};

const EMPTY: Form = {
  location: "", eventType: "", services: [],
  budget: "", vision: "", name: "", phone: "",
};

export function QuickEnquiryPopup({
  initialLocation = "",
  onClose,
}: {
  initialLocation?: string;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>({ ...EMPTY, location: initialLocation });
  const [submitting, setSubmitting] = useState(false);
  const [recording, setRecording] = useState(false);
  const [micLang, setMicLang] = useState("ml-IN");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const TOTAL = 6;
  const progress = ((step + 1) / TOTAL) * 100;

  const toggleService = (s: string) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }));

  const toggleMic = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { toast.error("Voice not supported in this browser"); return; }
    if (recording) { recognitionRef.current?.stop(); setRecording(false); return; }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sr: any = new SR();
    sr.lang = micLang;
    sr.interimResults = false;
    sr.continuous = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sr.onresult = (e: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const t = Array.from(e.results as any[]).slice(e.resultIndex).map((r: any) => r[0].transcript).join(" ");
      setForm((f) => ({ ...f, vision: (f.vision ? f.vision + " " : "") + t.trim() }));
    };
    sr.onerror = () => setRecording(false);
    sr.onend = () => setRecording(false);
    sr.start();
    recognitionRef.current = sr;
    setRecording(true);
  };

  const saveToDb = async (openWhatsApp = false) => {
    setSubmitting(true);
    try {
      await fetch("/api/photographers/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name || "Quick Enquiry",
          phone: form.phone,
          email: "",
          eventType: form.eventType,
          eventDate: "",
          location: form.location,
          hoursRequired: 4,
          message: `Services: ${form.services.join(", ")}. Budget: ${form.budget || "flexible"}. Vision: ${form.vision}`,
          budget: form.budget ? Number(form.budget) : undefined,
        }),
      });
      if (openWhatsApp) {
        const msg = encodeURIComponent(
          `Hi ShapeMyMoment! I want to plan a ${form.eventType} in ${form.location}.\nLooking for: ${form.services.join(", ")}.\nBudget: ${form.budget ? `₹${Number(form.budget).toLocaleString("en-IN")}` : "flexible"}.\n${form.vision ? `Vision: ${form.vision}` : ""}\nName: ${form.name}, Phone: ${form.phone}`
        );
        window.open(`https://wa.me/918089909386?text=${msg}`, "_blank");
      } else {
        toast.success("We received your request! We will get back to you within 10 minutes during working hours (8 AM – 10 PM IST).", { duration: 7000 });
      }
      onClose();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="w-full max-w-sm rounded-3xl border border-border bg-card shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
          <div className="flex-1">
            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-primary"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground font-semibold">Step {step + 1} of {TOTAL}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted transition shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step content */}
        <div className="px-5 py-5 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div key={step} variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2 }}>

              {/* Step 0 — Where */}
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold">Where is your event?</h2>
                  <select
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-semibold"
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  >
                    <option value="">Select district…</option>
                    {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              )}

              {/* Step 1 — What are you celebrating */}
              {step === 1 && (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold">What are you celebrating?</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {EVENT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, eventType: opt }))}
                        className={`rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition ${
                          form.eventType === opt
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 — What are you looking for */}
              {step === 2 && (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold">What are you looking for?</h2>
                  <p className="text-xs text-muted-foreground">Select all that apply</p>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_SERVICES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleService(s)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                          form.services.includes(s)
                            ? "border-primary bg-primary text-white"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 — Budget */}
              {step === 3 && (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold">What is your budget?</h2>
                  <div className="space-y-2">
                    {BUDGET_OPTIONS.map((b) => (
                      <button
                        key={b.value}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: b.value }))}
                        className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition ${
                          form.budget === b.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        ₹ {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 — Describe */}
              {step === 4 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Describe your vision</h2>
                    <div className="flex items-center gap-1.5">
                      {!recording && (
                        <select
                          value={micLang}
                          onChange={(e) => setMicLang(e.target.value)}
                          className="rounded-lg border border-border bg-background px-2 py-1 text-[11px] font-semibold"
                        >
                          <option value="ml-IN">മലയാളം</option>
                          <option value="en-IN">English</option>
                          <option value="kn-IN">ಕನ್ನಡ</option>
                          <option value="ta-IN">தமிழ்</option>
                        </select>
                      )}
                      <button
                        type="button"
                        onClick={toggleMic}
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                          recording ? "animate-pulse bg-red-100 text-red-600 ring-2 ring-red-400" : "bg-primary/10 text-primary hover:bg-primary/20"
                        }`}
                      >
                        {recording ? <><MicOff className="h-3.5 w-3.5" /> Stop</> : <><Mic className="h-3.5 w-3.5" /> Speak</>}
                      </button>
                    </div>
                  </div>
                  {recording && <p className="text-[11px] text-red-500 animate-pulse font-semibold">Listening… speak clearly</p>}
                  <textarea
                    rows={5}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Tell us what you have in mind — theme, must-haves, surprises…"
                    value={form.vision}
                    onChange={(e) => setForm((f) => ({ ...f, vision: e.target.value }))}
                  />
                </div>
              )}

              {/* Step 5 — Contact */}
              {step === 5 && (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold">Your contact details</h2>
                  <input
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                  <input
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                    placeholder="Phone number"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      disabled={submitting || !form.phone}
                      onClick={() => saveToDb(false)}
                      className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-bold hover:bg-muted transition disabled:opacity-50"
                    >
                      {submitting ? "Sending…" : "Submit Request"}
                    </button>
                    <button
                      type="button"
                      disabled={submitting || !form.phone}
                      onClick={() => saveToDb(true)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition disabled:opacity-50"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </button>
                  </div>
                  <p className="text-[11px] text-center text-muted-foreground">
                    WhatsApp saves your request and opens a chat with pre-filled details
                  </p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer nav */}
        <div className="flex items-center justify-between gap-2 border-t border-border px-5 py-4">
          {/* Hide Dismiss on step 0 until a location is selected */}
          {(step > 0 || !!form.location) ? (
            <button
              onClick={onClose}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground transition"
            >
              Dismiss
            </button>
          ) : (
            <span className="text-[11px] text-muted-foreground">Select a location to continue</span>
          )}
          {step < TOTAL - 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={step === 0 && !form.location}
              className="flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary/90 transition disabled:opacity-40"
            >
              {step === 3 && !form.budget ? "Skip" : "Next"} <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
