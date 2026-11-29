"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, BadgeCheck, MapPin, Star, MessageCircle, ArrowUpRight } from "lucide-react";
import { Input, Select, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/section";
import { HoverLift } from "@/components/animations/motion";
import { formatCurrency, getWhatsAppUrl } from "@/lib/utils";
import { getDemoPhotographers, type DemoPhotographer } from "@/lib/data";
import { EVENT_TYPES } from "@/types";

const CATEGORY_TABS = [
  { id: "all", label: "✨ All" },
  { id: "photo", label: "📷 Photographers" },
  { id: "henna", label: "🌿 Henna Artists" },
  { id: "makeup", label: "💄 Makeup Artists" },
  { id: "hamper", label: "🎁 Hampers & Gifts" },
  { id: "cake", label: "🎂 Cake Bakers" },
] as const;

function getCategoryBadge(category: string) {
  const c = (category || "").toLowerCase();
  if (c.includes("henna") || c.includes("mehendi"))
    return <Badge className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5">🌿 Henna Artist</Badge>;
  if (c.includes("makeup") || c.includes("style") || c.includes("beauty"))
    return <Badge className="bg-purple-600 text-white font-bold text-[10px] px-2 py-0.5">💄 Makeup Artist</Badge>;
  if (c.includes("hamper") || c.includes("gift"))
    return <Badge className="bg-amber-600 text-white font-bold text-[10px] px-2 py-0.5">🎁 Hamper Maker</Badge>;
  if (c.includes("cake") || c.includes("baker") || c.includes("dessert"))
    return <Badge className="bg-pink-600 text-white font-bold text-[10px] px-2 py-0.5">🎂 Cake Baker</Badge>;
  return <Badge className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5">📷 Photographer</Badge>;
}

export function PhotographerDirectory({ initial }: { initial: DemoPhotographer[] }) {
  const [liveList, setLiveList] = useState<DemoPhotographer[]>(initial);
  const [category, setCategory] = useState("all");
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [eventType, setEventType] = useState("");
  const [minExperience, setMinExperience] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("recommended");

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
    const onFocus = () => refreshLive();
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    return () => {
      if (bc) bc.close();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, [refreshLive]);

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

  const hasActiveFilters = category !== "all" || !!q || !!location || !!eventType || !!minExperience || !!maxPrice || !!minRating || !!availability;

  return (
    <div className="space-y-8">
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
              <Button
                variant="ghost"
                size="sm"
                className="text-[11px] h-7 px-2 text-primary"
                onClick={() => { setCategory("all"); setQ(""); setLocation(""); setEventType(""); setMinExperience(""); setMaxPrice(""); setMinRating(""); setAvailability(""); setSort("recommended"); }}
              >
                Reset
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-xs font-bold">Search</Label>
              <div className="relative mt-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Name, skill, category…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="pl-9 text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-bold">Location</Label>
              <Input
                placeholder="City or district…"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Event Type</Label>
              <Select value={eventType} onChange={(e) => setEventType(e.target.value)} className="mt-1 text-xs">
                <option value="">All events</option>
                {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
            </div>

            <div>
              <Label className="text-xs font-bold">Min Experience (yrs)</Label>
              <Input
                type="number"
                min={0}
                placeholder="e.g. 3"
                value={minExperience}
                onChange={(e) => setMinExperience(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Max Budget (₹)</Label>
              <Input
                type="number"
                min={0}
                placeholder="e.g. 20000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>

            <div>
              <Label className="text-xs font-bold">Min Rating</Label>
              <Select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="mt-1 text-xs">
                <option value="">Any rating</option>
                <option value="4">4+ stars</option>
                <option value="4.5">4.5+ stars</option>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-bold">Availability</Label>
              <Select value={availability} onChange={(e) => setAvailability(e.target.value)} className="mt-1 text-xs">
                <option value="">Any</option>
                <option value="available">Available</option>
                <option value="limited">Limited slots</option>
              </Select>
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
              <Select value={sort} onChange={(e) => setSort(e.target.value)} className="text-xs font-semibold">
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="experience">Most Experienced</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="featured">Featured</option>
              </Select>
            </div>
          </div>

          {results.length === 0 ? (
            liveList.length === 0 ? (
              /* No partners at all */
              <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-4">
                <span className="text-3xl">🎉</span>
                <h3 className="text-base font-extrabold">We&apos;re building our network</h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  Our team is personally onboarding verified creative partners across South India. Chat with us — we&apos;ll match you with the right partner for your event.
                </p>
                <a href={getWhatsAppUrl("Hi ShapeMyMoment! I am looking for a creative partner for my event. Can you help me find the right one?")} target="_blank" rel="noopener noreferrer" className="inline-flex">
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-bold">
                    <MessageCircle className="h-4 w-4" /> Find My Partner via WhatsApp
                  </Button>
                </a>
              </div>
            ) : (
              /* Partners exist but filters returned nothing */
              <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-4">
                <span className="flex justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <MessageCircle className="h-7 w-7" />
                  </span>
                </span>
                <div>
                  <p className="text-base font-extrabold text-foreground">
                    No partners found{location ? ` in "${location}"` : ""}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">
                    {location
                      ? `We're growing our network in ${location}. Chat with us — we'll personally help you find the right creative partner nearby.`
                      : "Try adjusting your filters, or chat with us and we'll find the right match."}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={getWhatsAppUrl(`Hi ShapeMyMoment! I am looking for a creative partner${location ? ` in ${location}` : ""} for my event. Can you help?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-bold">
                      <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                    </Button>
                  </a>
                  {hasActiveFilters && (
                    <Button variant="outline" size="sm" onClick={() => { setCategory("all"); setQ(""); setLocation(""); setEventType(""); setMinExperience(""); setMaxPrice(""); setMinRating(""); setAvailability(""); setSort("recommended"); }}>
                      Clear Filters
                    </Button>
                  )}
                </div>
              </div>
            )
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <HoverLift key={p.id}>
                  <PhotographerCard photographer={p} />
                </HoverLift>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PhotographerCard({ photographer: p }: { photographer: DemoPhotographer }) {
  const reviewCount = Number(p.reviewCount) || 0;
  const hasReviews = reviewCount > 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3]">
        <Image
          src={p.profilePhoto}
          alt={p.name}
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 z-10">
          {getCategoryBadge(p.category)}
          {p.verified && (
            <Badge className="gap-1 bg-blue-600/90 text-white font-bold text-[10px] backdrop-blur-xs">
              <BadgeCheck className="h-3 w-3" /> Verified
            </Badge>
          )}
          {p.featured && <Badge variant="gold" className="text-[10px]">Featured</Badge>}
        </div>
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
          <div className="flex items-center gap-1.5">
            <a
              href={getWhatsAppUrl(`Hi ${p.name}! I found you on ShapeMyMoment and would like to inquire about availability.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="h-8 px-2.5 text-[11px] font-bold gap-1 bg-emerald-600 hover:bg-emerald-700 text-white">
                <MessageCircle className="h-3.5 w-3.5" /> Chat
              </Button>
            </a>
            <Link href={`/photographers/${p.slug}`}>
              <Button size="sm" variant="outline" className="h-8 px-2.5 text-[11px] font-bold gap-1">
                Profile <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
