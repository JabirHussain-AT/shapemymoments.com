"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, X, Sparkles, CheckCircle2 } from "lucide-react";

const LOCATIONS = [
  // Wayanad
  { id: "wayanad", label: "Wayanad", state: "Kerala", region: "North Kerala", emoji: "🌿" },
  { id: "kalpetta", label: "Kalpetta", state: "Kerala", region: "Wayanad", emoji: "🌿" },
  { id: "sulthan-bathery", label: "Sulthan Bathery", state: "Kerala", region: "Wayanad", emoji: "🌿" },
  { id: "mananthavady", label: "Mananthavady", state: "Kerala", region: "Wayanad", emoji: "🌿" },
  // Kozhikode
  { id: "kozhikode", label: "Kozhikode", state: "Kerala", region: "North Kerala", emoji: "🌊" },
  { id: "calicut", label: "Calicut City", state: "Kerala", region: "Kozhikode", emoji: "🌊" },
  { id: "feroke", label: "Feroke", state: "Kerala", region: "Kozhikode", emoji: "🌊" },
  // Kerala districts
  { id: "thrissur", label: "Thrissur", state: "Kerala", region: "Central Kerala", emoji: "🏛️" },
  { id: "ernakulam", label: "Ernakulam / Kochi", state: "Kerala", region: "Central Kerala", emoji: "🏙️" },
  { id: "malappuram", label: "Malappuram", state: "Kerala", region: "North Kerala", emoji: "🕌" },
  { id: "palakkad", label: "Palakkad", state: "Kerala", region: "Kerala", emoji: "🌾" },
  { id: "kannur", label: "Kannur", state: "Kerala", region: "North Kerala", emoji: "🌴" },
  { id: "kasaragod", label: "Kasaragod", state: "Kerala", region: "North Kerala", emoji: "🌴" },
  { id: "manjeri", label: "Manjeri", state: "Kerala", region: "Malappuram", emoji: "🕌" },
  { id: "tirur", label: "Tirur", state: "Kerala", region: "Malappuram", emoji: "🕌" },
  { id: "perinthalmanna", label: "Perinthalmanna", state: "Kerala", region: "Malappuram", emoji: "🕌" },
  { id: "kollam", label: "Kollam", state: "Kerala", region: "South Kerala", emoji: "🌴" },
  { id: "thiruvananthapuram", label: "Thiruvananthapuram", state: "Kerala", region: "South Kerala", emoji: "🏛️" },
  { id: "alappuzha", label: "Alappuzha / Alleppey", state: "Kerala", region: "Central Kerala", emoji: "⛵" },
  { id: "kottayam", label: "Kottayam", state: "Kerala", region: "Central Kerala", emoji: "🌿" },
  { id: "idukki", label: "Idukki", state: "Kerala", region: "Central Kerala", emoji: "☕" },
  // Karnataka
  { id: "bangalore", label: "Bangalore", state: "Karnataka", region: "Karnataka", emoji: "🏙️" },
  { id: "mysore", label: "Mysore", state: "Karnataka", region: "Karnataka", emoji: "🏯" },
  // Tamil Nadu
  { id: "coimbatore", label: "Coimbatore", state: "Tamil Nadu", region: "Tamil Nadu", emoji: "🏭" },
  { id: "ooty", label: "Ooty", state: "Tamil Nadu", region: "Nilgiris", emoji: "🌲" },
];

const IP_TO_LOCATION: Record<string, string> = {
  "Kerala": "kozhikode",
  "Karnataka": "bangalore",
  "Tamil Nadu": "coimbatore",
};

const STORAGE_KEY = "smm_user_location";

export function LocationPopup() {
  const [visible, setVisible] = useState(false);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [suggested, setSuggested] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } })();
    if (saved) return;

    const timer = setTimeout(() => {
      setVisible(true);
      // Detect state from IP via ipapi (free, no key needed)
      fetch("https://ipapi.co/json/")
        .then((r) => r.json())
        .then((d: { region?: string; city?: string }) => {
          const city = (d.city || "").toLowerCase();
          const region = d.region || "";
          // Try city match first
          const cityMatch = LOCATIONS.find((l) =>
            l.label.toLowerCase().includes(city) || city.includes(l.label.toLowerCase())
          );
          if (cityMatch) { setSuggested(cityMatch.id); return; }
          // Fall back to state
          const stateId = IP_TO_LOCATION[region];
          if (stateId) setSuggested(stateId);
        })
        .catch(() => {});
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visible) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [visible]);

  const filtered = LOCATIONS.filter(
    (l) =>
      l.label.toLowerCase().includes(q.toLowerCase()) ||
      l.region.toLowerCase().includes(q.toLowerCase()) ||
      l.state.toLowerCase().includes(q.toLowerCase())
  );

  const suggestedLoc = suggested ? LOCATIONS.find((l) => l.id === suggested) : null;

  const confirm = (id: string) => {
    const loc = LOCATIONS.find((l) => l.id === id);
    if (!loc) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: loc.id, label: loc.label })); } catch {}
    setVisible(false);
    // Dispatch a custom event so other components can react
    window.dispatchEvent(new CustomEvent("smm_location_set", { detail: loc }));
  };

  const dismiss = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: "all", label: "All Locations" })); } catch {}
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs"
            onClick={dismiss}
          />

          {/* Sheet */}
          <motion.div
            key="sheet"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 z-[90] bg-background rounded-t-3xl shadow-2xl border-t border-border max-h-[88vh] flex flex-col"
          >
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/25" />
            </div>

            {/* Header */}
            <div className="px-5 pb-3 pt-1 flex items-start justify-between gap-3 shrink-0 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-foreground leading-tight">Where are you celebrating?</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">We show you the nearest creatives & services</p>
                </div>
              </div>
              <button
                onClick={dismiss}
                className="shrink-0 mt-0.5 h-8 w-8 rounded-full flex items-center justify-center bg-muted text-muted-foreground hover:bg-muted/80"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* IP-detected suggestion */}
            {suggestedLoc && (
              <div className="px-5 pt-3 pb-0 shrink-0">
                <button
                  onClick={() => confirm(suggestedLoc.id)}
                  className="w-full flex items-center justify-between gap-3 rounded-2xl border border-primary/40 bg-primary/5 px-4 py-3 text-left transition hover:bg-primary/10 group"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-foreground">Detected: {suggestedLoc.emoji} {suggestedLoc.label}</p>
                      <p className="text-[10px] text-muted-foreground">{suggestedLoc.state} · Based on your location</p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition" />
                </button>
              </div>
            )}

            {/* Search */}
            <div className="px-5 pt-3 pb-2 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search city, district or region..."
                  className="w-full rounded-xl border border-border bg-muted/40 pl-9 pr-4 py-2.5 text-sm font-medium outline-none focus:border-primary/60 focus:bg-background transition placeholder:text-muted-foreground/60"
                />
              </div>
            </div>

            {/* Location grid — scrollable */}
            <div className="overflow-y-auto px-5 pb-6 pt-1 flex-1">
              {/* Group by state */}
              {(["Kerala", "Karnataka", "Tamil Nadu"] as const).map((state) => {
                const stateItems = filtered.filter((l) => l.state === state);
                if (stateItems.length === 0) return null;
                return (
                  <div key={state} className="mb-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-muted-foreground mb-2">{state}</p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {stateItems.map((loc) => (
                        <button
                          key={loc.id}
                          onClick={() => { setSelected(loc.id); confirm(loc.id); }}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                            selected === loc.id
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"
                          }`}
                        >
                          <span className="text-base leading-none">{loc.emoji}</span>
                          <div className="min-w-0">
                            <p className="truncate font-bold">{loc.label}</p>
                            <p className="text-[10px] text-muted-foreground truncate">{loc.region}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No matching location found — <button onClick={dismiss} className="text-primary font-semibold hover:underline">continue anyway</button>
                </div>
              )}
            </div>

            {/* Footer note */}
            <div className="px-5 py-3 border-t border-border bg-muted/20 shrink-0 flex items-center justify-between gap-3">
              <p className="text-[11px] text-muted-foreground">
                🇮🇳 <strong className="text-foreground">ShapeMyMoment</strong> — Made with love in Kerala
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
