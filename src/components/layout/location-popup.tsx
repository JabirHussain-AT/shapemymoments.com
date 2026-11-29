"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, ChevronRight, X } from "lucide-react";
import { DISTRICTS } from "@/lib/locations";
import { toast } from "sonner";

const EVENT_OPTIONS = [
  "Wedding", "Birthday", "Engagement", "Anniversary",
  "Baby Shower", "Honeymoon", "Corporate", "Other",
];

const STORAGE_KEY = "smm_user_location";

type Step = 0 | 1 | 2;

export function LocationPopup() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [location, setLocation] = useState("");
  const [eventType, setEventType] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } })();
    if (saved) return;
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  const saveLocation = (loc: string) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: loc, label: loc })); } catch {}
    window.dispatchEvent(new CustomEvent("smm_location_set", { detail: { id: loc, label: loc } }));
  };

  const dismiss = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: "all", label: "All Locations" })); } catch {}
    setVisible(false);
  };

  const pickLocation = (loc: string) => {
    setLocation(loc);
    saveLocation(loc);
    setStep(1);
  };

  const finishWithLead = async () => {
    if (!phone) { setVisible(false); return; }
    setSubmitting(true);
    try {
      await fetch("/api/photographers/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || "Quick Enquiry",
          phone,
          email: "",
          eventType: eventType || "General",
          location,
          hoursRequired: 4,
          message: `Landing page quick enquiry. Event: ${eventType || "not specified"}.`,
        }),
      });
    } catch { /* non-fatal */ }
    // Open WhatsApp with pre-filled details
    const msg = encodeURIComponent(
      `Hi ShapeMyMoment! I want to plan ${eventType ? `a ${eventType}` : "an event"} in ${location}.\nName: ${name || "—"}, Phone: ${phone}`
    );
    window.open(`https://wa.me/918089909386?text=${msg}`, "_blank");
    toast.success("Saved! We will get back to you within 10 minutes (8 AM – 10 PM IST).", { duration: 6000 });
    setVisible(false);
    setSubmitting(false);
  };

  const TOTAL = 3;
  const progress = ((step + 1) / TOTAL) * 100;

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm"
            onClick={dismiss}
          />

          <motion.div
            key="sheet"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 z-[90] bg-background rounded-t-3xl shadow-2xl border-t border-border max-h-[88vh] flex flex-col"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/25" />
            </div>

            {/* Header */}
            <div className="px-5 pb-3 pt-1 flex items-center gap-3 shrink-0 border-b border-border">
              <div className="flex-1">
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground font-semibold">Step {step + 1} of {TOTAL}</p>
              </div>
              <button
                onClick={dismiss}
                className="shrink-0 h-8 w-8 rounded-full flex items-center justify-center bg-muted text-muted-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step content */}
            <div className="overflow-y-auto flex-1 px-5 py-4">
              <AnimatePresence mode="wait">

                {/* Step 0 — Location */}
                {step === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-foreground">Where are you celebrating?</p>
                        <p className="text-[11px] text-muted-foreground">We show the nearest creatives and services</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {DISTRICTS.map((d) => (
                        <button
                          key={d}
                          onClick={() => pickLocation(d)}
                          className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-left text-xs font-semibold hover:border-primary/50 hover:bg-primary/5 transition"
                        >
                          <MapPin className="h-3 w-3 shrink-0 text-primary" />
                          <span className="truncate">{d}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 1 — Celebration type */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-base font-extrabold">What are you celebrating?</p>
                      <p className="text-xs text-muted-foreground mt-0.5">in <strong>{location}</strong> — select one</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {EVENT_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => { setEventType(opt); setStep(2); }}
                          className={`rounded-xl border px-3 py-3 text-left text-sm font-semibold transition ${
                            eventType === opt
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border hover:border-primary/40"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="w-full text-center text-xs font-semibold text-muted-foreground hover:text-foreground transition py-1"
                    >
                      Skip — just show me partners
                    </button>
                  </motion.div>
                )}

                {/* Step 2 — Contact (optional) */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-base font-extrabold">Want us to reach out?</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {eventType ? `${eventType} in ${location}` : `in ${location}`} — leave your number and we will call you back
                      </p>
                    </div>
                    <input
                      className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                      placeholder="Your name (optional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <input
                      className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                      placeholder="Phone number"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <button
                      type="button"
                      disabled={submitting || !phone}
                      onClick={finishWithLead}
                      className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {submitting ? "Saving…" : "Save & Chat on WhatsApp"} <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setVisible(false)}
                      className="w-full text-center text-xs font-semibold text-muted-foreground hover:text-foreground transition py-1"
                    >
                      No thanks — take me to partners
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-border bg-muted/20 shrink-0 flex items-center justify-between gap-3">
              <p className="text-[11px] text-muted-foreground">
                <strong className="text-foreground">ShapeMyMoment</strong> — Made in Love India
              </p>
              <button onClick={dismiss} className="text-[11px] font-semibold text-muted-foreground hover:text-foreground">
                Skip for now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
