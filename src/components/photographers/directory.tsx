"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Star, ArrowUpRight, SlidersHorizontal, X, ChevronDown, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { getDemoPhotographers, type DemoPhotographer } from "@/lib/data";
import { EVENT_TYPES } from "@/types";
import { DISTRICTS } from "@/lib/locations";

const CATEGORY_TABS = [
  { id: "all", label: "All" },
  { id: "photo", label: "Photographers" },
  { id: "henna", label: "Henna Artists" },
  { id: "makeup", label: "Makeup Artists" },
  { id: "hamper", label: "Hampers & Gifts" },
  { id: "cake", label: "Cake Bakers" },
] as const;


function getStatusDot(availability?: string) {
  if (availability === "available")
    return <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white shadow" />;
  if (availability === "limited")
    return <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white shadow" />;
  return null;
}

function getCategoryColor(category: string) {
  const c = (category || "").toLowerCase();
  if (c.includes("henna") || c.includes("mehendi")) return "bg-emerald-600";
  if (c.includes("makeup") || c.includes("style") || c.includes("beauty")) return "bg-purple-600";
  if (c.includes("hamper") || c.includes("gift")) return "bg-amber-600";
  if (c.includes("cake") || c.includes("baker")) return "bg-pink-600";
  return "bg-blue-600";
}

function getCategoryShortLabel(category: string) {
  const c = (category || "").toLowerCase();
  if (c.includes("henna") || c.includes("mehendi")) return "Henna";
  if (c.includes("makeup") || c.includes("style")) return "Makeup";
  if (c.includes("hamper") || c.includes("gift")) return "Hamper";
  if (c.includes("cake") || c.includes("baker")) return "Cake";
  return "Photo";
}

/* ── Large suggest card (horizontal scroll strip) ─────────────────── */
function SuggestCard({ p }: { p: DemoPhotographer }) {
  const hasReviews = Number(p.reviewCount) > 0;
  const coverSrc = p.coverImage || (p.portfolio?.[0]?.url ?? p.portfolio?.[0]?.image) || p.profilePhoto;

  return (
    <Link
      href={`/photographers/${p.slug}`}
      className="relative flex-none w-[78vw] max-w-[310px] rounded-3xl overflow-hidden shadow-xl snap-start active:scale-[0.97] transition-transform"
    >
      <div className="relative aspect-[3/4]">
        <Image src={coverSrc} alt={p.name} fill className="object-cover" sizes="76vw" />

        {/* Top fade for badge readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />

        {/* Top row */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-black text-white tracking-wide ${getCategoryColor(p.category)}`}>
            {getCategoryShortLabel(p.category)}
          </span>
          {p.availability === "available" && (
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/90 backdrop-blur-sm px-2 py-0.5 text-[9px] font-black text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Available
            </span>
          )}
          {p.availability === "limited" && (
            <span className="flex items-center gap-1 rounded-full bg-amber-500/90 backdrop-blur-sm px-2 py-0.5 text-[9px] font-black text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" /> Limited
            </span>
          )}
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1.5">
          {hasReviews && (
            <div className="flex items-center gap-1">
              {[...Array(Math.round(p.rating))].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-[11px] font-bold text-white/90 ml-0.5">{p.rating.toFixed(1)}</span>
            </div>
          )}
          <p className="text-base font-black text-white leading-tight">{p.name}</p>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-white/70 shrink-0" />
            <p className="text-[11px] text-white/80 font-medium truncate">{p.location}</p>
          </div>
          {p.startingPrice > 0 && (
            <p className="text-[11px] text-white/70 font-semibold">
              from <span className="text-white font-black">{formatCurrency(p.startingPrice)}</span>
            </p>
          )}
        </div>

        {p.verified && (
          <div className="absolute top-11 right-3">
            <BadgeCheck className="h-5 w-5 text-blue-400 drop-shadow" />
          </div>
        )}
      </div>
    </Link>
  );
}

/* ── Compact card (2-per-row grid, fully image-dominant) ───────────── */
function CompactCard({ p }: { p: DemoPhotographer }) {
  const hasReviews = Number(p.reviewCount) > 0;

  return (
    <Link
      href={`/photographers/${p.slug}`}
      className="relative overflow-hidden rounded-2xl shadow-md active:scale-[0.97] transition-transform"
    >
      <div className="relative aspect-[3/4]">
        <Image src={p.profilePhoto} alt={p.name} fill className="object-cover" sizes="50vw" />

        {/* Full gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Top: category chip */}
        <div className="absolute top-2 left-2">
          <span className={`rounded-full px-2 py-0.5 text-[9px] font-black text-white ${getCategoryColor(p.category)}`}>
            {getCategoryShortLabel(p.category)}
          </span>
        </div>

        {/* Top right: status dot */}
        {p.availability === "available" && (
          <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-[2.5px] ring-white shadow-md" />
        )}
        {p.availability === "limited" && (
          <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-amber-400 ring-[2.5px] ring-white shadow-md" />
        )}

        {/* Bottom: all info overlaid */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 space-y-0.5">
          {hasReviews && (
            <div className="flex items-center gap-0.5">
              <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-black text-amber-300">{p.rating.toFixed(1)}</span>
            </div>
          )}
          <p className="text-xs font-black text-white leading-tight truncate">{p.name}</p>
          <p className="flex items-center gap-0.5 text-[10px] text-white/70 truncate">
            <MapPin className="h-2.5 w-2.5 shrink-0" />{p.location}
          </p>
          {p.verified && (
            <div className="flex items-center gap-0.5 pt-0.5">
              <BadgeCheck className="h-3 w-3 text-blue-400" />
              <span className="text-[9px] text-blue-300 font-bold">Verified</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

/* ── Desktop card (unchanged feel, cleaner) ───────────────────────── */
export function PhotographerCard({ photographer: p }: { photographer: DemoPhotographer }) {
  const reviewCount = Number(p.reviewCount) || 0;
  const hasReviews = reviewCount > 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3]">
        <Image src={p.profilePhoto} alt={p.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 z-10">
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${getCategoryColor(p.category)}`}>
            {getCategoryShortLabel(p.category)}
          </span>
          {p.verified && (
            <Badge className="gap-1 bg-blue-600/90 text-white font-bold text-[10px] backdrop-blur-xs">
              <BadgeCheck className="h-3 w-3" /> Verified
            </Badge>
          )}
          {p.featured && <Badge variant="gold" className="text-[10px]">Featured</Badge>}
        </div>
        {getStatusDot(p.availability)}
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-foreground text-base leading-snug">{p.name}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" /> {p.location}
            </p>
          </div>
          {hasReviews && (
            <div className="text-right shrink-0">
              <p className="flex items-center gap-1 font-bold text-xs text-foreground bg-background border border-border px-2 py-0.5 rounded-full shadow-xs">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {p.rating.toFixed(1)}
              </p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{reviewCount} review{reviewCount !== 1 ? "s" : ""}</p>
            </div>
          )}
        </div>
        {(p.yearsOfExperience > 0 || p.specializations.length > 0) && (
          <p className="text-xs text-muted-foreground font-medium">
            {p.yearsOfExperience > 0 ? `${p.yearsOfExperience}+ yrs` : ""}
            {p.yearsOfExperience > 0 && p.specializations.length > 0 ? " · " : ""}
            {p.specializations.slice(0, 2).join(", ")}
          </p>
        )}
        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase font-bold text-muted-foreground">Starting Rate</p>
            <p className="text-xs font-extrabold text-foreground">
              {p.startingPrice ? formatCurrency(p.startingPrice) : "On request"}
            </p>
          </div>
          <Link href={`/photographers/${p.slug}`} className="block w-full">
            <Button size="sm" className="w-full h-8 px-2.5 text-[11px] font-bold gap-1">
              View Profile <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}


/* ── Empty state ──────────────────────────────────────────────────── */
function EmptyState({ location, hasFilters, onClear }: { location: string; hasFilters: boolean; onClear: () => void }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-4">
      <div>
        <p className="text-base font-extrabold text-foreground">
          No partners found{location ? ` in ${location}` : ""}
        </p>
        <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">
          {location
            ? `We're growing our network in ${location}. Submit an enquiry and we'll personally find the right partner for you.`
            : "Try adjusting your filters, or submit an enquiry and we'll find the right match."}
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link href="/plan-event">
          <Button className="gap-2 font-bold">Submit Enquiry</Button>
        </Link>
        {hasFilters && (
          <Button variant="outline" size="sm" onClick={onClear}>
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}

/* ── Main directory component ─────────────────────────────────────── */
export function PhotographerDirectory({
  initial,
  initialCategory = "all",
}: {
  initial: DemoPhotographer[];
  initialCategory?: string;
}) {
  const [liveList, setLiveList] = useState<DemoPhotographer[]>(initial);
  const [category, setCategory] = useState(initialCategory);
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [eventType, setEventType] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minExperience, setMinExperience] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { setLiveList(initial); }, [initial]);

  const refreshLive = useCallback(async () => {
    try {
      const res = await fetch("/api/creatives", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) setLiveList(json.data);
    } catch {}
  }, []);

  useEffect(() => {
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel("smm_partner_channel");
      bc.onmessage = (e) => { if (e.data?.type === "CREATIVE_UPDATED") refreshLive(); };
    } catch {}
    const onStorage = (e: StorageEvent) => { if (e.key === "smm_creative_updated") refreshLive(); };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refreshLive);
    return () => {
      if (bc) bc.close();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refreshLive);
    };
  }, [refreshLive]);

  const clearAll = useCallback(() => {
    setCategory("all"); setQ(""); setLocation(""); setEventType("");
    setMinExperience(""); setMaxPrice(""); setMinRating(""); setAvailability("");
    setSort("recommended");
  }, []);

  const hasActiveFilters = category !== "all" || !!q || !!location || !!eventType || !!minExperience || !!maxPrice || !!minRating || !!availability;

  const results = useMemo(() => {
    return getDemoPhotographers(liveList, {
      category: category !== "all" ? category : undefined,
      q: q || undefined,
      location: location || undefined,
      eventType: eventType || undefined,
      minExperience: minExperience ? Number(minExperience) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minRating: minRating ? Number(minRating) : undefined,
      availability: availability || undefined,
      sort,
    });
  }, [liveList, category, q, location, eventType, minExperience, maxPrice, minRating, availability, sort]);

  /* Suggests: featured first → rating → all, filtered by location + category */
  const suggests = useMemo(() => {
    const approved = liveList.filter((c) => c.status === "APPROVED" || !c.status);
    let pool = category !== "all"
      ? getDemoPhotographers(approved, { category })
      : approved;
    if (location) {
      const locFiltered = getDemoPhotographers(pool, { location });
      if (locFiltered.length > 0) pool = locFiltered;
    }
    return [...pool]
      .sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      })
      .slice(0, 10);
  }, [liveList, location, category]);

  return (
    <>
      {/* ── MOBILE LAYOUT ── */}
      <div className="md:hidden space-y-4 pb-24">
        {/* Location + Search bar row */}
        <div className="flex items-center gap-2">
          {/* Location picker */}
          <div className="relative flex-1">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full appearance-none rounded-xl border border-border bg-background pl-9 pr-8 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="">All locations</option>
              {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          {/* Filter button */}
          <button
            onClick={() => setShowFilters(true)}
            className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${hasActiveFilters ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground"}`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {hasActiveFilters && (
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-primary" />
            )}
          </button>
        </div>

        {/* Search (compact, inline) */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            placeholder="Search by name, skill…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full rounded-xl border border-border bg-background pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold transition shrink-0 ${
                category === tab.id
                  ? "bg-primary text-white ring-2 ring-primary/40"
                  : "bg-card border border-border text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {liveList.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-4">
            <h3 className="text-base font-extrabold">We&apos;re building our network</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
              Our team is onboarding verified creative partners. Submit an enquiry — we&apos;ll match you with the right one.
            </p>
            <Link href="/plan-event"><Button className="font-bold">Find My Partner</Button></Link>
          </div>
        ) : (
          <>
            {/* ShapeMyMoment Suggests strip */}
            {suggests.length > 0 && !q && (
              <div className="space-y-3">
                <div className="flex items-center justify-between px-0.5">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-primary">
                      ShapeMyMoment Suggests
                    </p>
                    <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                      {location ? `Top picks in ${location}` : "Handpicked for you"}
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-black text-primary">
                    {suggests.length} picks
                  </span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 snap-x snap-mandatory">
                  {suggests.map((p) => <SuggestCard key={p.id} p={p} />)}
                  {/* End spacer */}
                  <div className="flex-none w-1" />
                </div>
              </div>
            )}

            {/* Explore section */}
            {results.length > 0 ? (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between px-0.5">
                  <div>
                    <p className="text-base font-black text-foreground tracking-tight">
                      {hasActiveFilters ? "Results" : "Explore"}
                    </p>
                    <p className="text-[11px] text-muted-foreground font-medium">
                      {results.length} creative partner{results.length !== 1 ? "s" : ""}
                      {location ? ` · ${location}` : ""}
                    </p>
                  </div>
                  {hasActiveFilters && (
                    <button
                      onClick={clearAll}
                      className="rounded-full border border-border px-3 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground transition"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {results.map((p) => <CompactCard key={p.id} p={p} />)}
                </div>
              </div>
            ) : (
              <EmptyState location={location} hasFilters={hasActiveFilters} onClear={clearAll} />
            )}
          </>
        )}
      </div>

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:block space-y-8">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
                category === tab.id
                  ? "bg-primary text-white ring-2 ring-primary/40 shadow-sm"
                  : "bg-card border border-border text-foreground hover:bg-muted/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Filters sidebar */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-5 shadow-xs lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Filters</h2>
              {hasActiveFilters && (
                <button onClick={clearAll} className="text-[11px] h-7 px-2 text-primary font-bold">
                  Reset
                </button>
              )}
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    placeholder="Name, skill, category…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Location</label>
                <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:outline-none">
                  <option value="">All locations</option>
                  {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Event Type</label>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:outline-none">
                  <option value="">All events</option>
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Max Budget (₹)</label>
                <input type="number" min={0} placeholder="e.g. 20000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Min Rating</label>
                <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:outline-none">
                  <option value="">Any rating</option>
                  <option value="4">4+ stars</option>
                  <option value="4.5">4.5+ stars</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Availability</label>
                <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs focus:outline-none">
                  <option value="">Any</option>
                  <option value="available">Available</option>
                  <option value="limited">Limited slots</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-bold text-muted-foreground">
                <strong className="text-foreground">{results.length}</strong> partner{results.length !== 1 ? "s" : ""} found
                {hasActiveFilters ? " (filtered)" : ""}
              </p>
              <div className="sm:w-52">
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold focus:outline-none">
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="featured">Featured</option>
                </select>
              </div>
            </div>

            {results.length === 0 ? (
              liveList.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-4">
                  <h3 className="text-base font-extrabold">We&apos;re building our network</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                    Our team is personally onboarding verified creative partners across South India.
                  </p>
                  <Link href="/plan-event"><Button className="gap-2 font-bold">Find My Partner</Button></Link>
                </div>
              ) : (
                <EmptyState location={location} hasFilters={hasActiveFilters} onClear={clearAll} />
              )
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p) => (
                  <PhotographerCard key={p.id} photographer={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Filter bottom sheet (mobile) ── */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setShowFilters(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            className="absolute bottom-0 left-0 right-0 rounded-t-3xl border-t border-border bg-card p-5 space-y-4 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h2 className="text-sm font-extrabold">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="rounded-full border border-border p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">Event Type</label>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none">
                  <option value="">All events</option>
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Max Budget (₹)</label>
                <input type="number" min={0} placeholder="e.g. 20000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Min Rating</label>
                <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none">
                  <option value="">Any rating</option>
                  <option value="4">4+ stars</option>
                  <option value="4.5">4.5+ stars</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Availability</label>
                <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none">
                  <option value="">Any</option>
                  <option value="available">Available</option>
                  <option value="limited">Limited slots</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Min Experience (yrs)</label>
                <input type="number" min={0} placeholder="e.g. 3" value={minExperience} onChange={(e) => setMinExperience(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none" />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              {hasActiveFilters && (
                <Button variant="outline" className="flex-1" onClick={() => { clearAll(); setShowFilters(false); }}>
                  Clear All
                </Button>
              )}
              <Button className="flex-1 font-bold" onClick={() => setShowFilters(false)}>
                Show Results
              </Button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
