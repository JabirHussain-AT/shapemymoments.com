"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  MapPin,
  Star,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Search,
  Compass,
  Camera,
  Flower2,
  Palette,
  Gift,
  Cake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, getWhatsAppUrl } from "@/lib/utils";
import { filterCreativesList, type DemoCreative } from "@/lib/data";

const CATEGORIES = [
  { id: "All", label: "All", icon: Sparkles },
  { id: "Photographers", label: "Photographers", icon: Camera },
  { id: "Henna Artists", label: "Henna Artists", icon: Flower2 },
  { id: "Makeup Artists", label: "Makeup Artists", icon: Palette },
  { id: "Hamper Makers", label: "Hampers & Gifts", icon: Gift },
  { id: "Cake Bakers", label: "Cake Bakers", icon: Cake },
];

const ALL_MAJOR_LOCATIONS = [
  "All South India",
  "Kalpetta",
  "Wayanad",
  "Sulthan Bathery",
  "Mananthavady",
  "Kozhikode",
  "Kannur",
  "Kochi",
  "Ernakulam",
  "Thiruvananthapuram",
  "Thrissur",
  "Palakkad",
  "Kottayam",
  "Alappuzha",
  "Malappuram",
  "Mysuru",
  "Bengaluru",
  "Chennai",
  "Coimbatore",
];

export function CreativeShowcase({ creatives }: { creatives: DemoCreative[] }) {
  const [liveCreatives, setLiveCreatives] = useState<DemoCreative[]>(creatives);
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All South India");

  useEffect(() => {
    setLiveCreatives(creatives);
  }, [creatives]);

  const refreshCreatives = useCallback(async () => {
    try {
      const res = await fetch("/api/creatives", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setLiveCreatives(json.data);
      }
    } catch {}
  }, []);

  useEffect(() => {
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel("smm_partner_channel");
      bc.onmessage = (e) => { if (e.data?.type === "CREATIVE_UPDATED") refreshCreatives(); };
    } catch {}
    const onStorage = (e: StorageEvent) => { if (e.key === "smm_creative_updated") refreshCreatives(); };
    const onFocus = () => refreshCreatives();
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    return () => {
      if (bc) bc.close();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, [refreshCreatives]);

  const filtered = useMemo(() => {
    return filterCreativesList(liveCreatives, {
      category: activeTab,
      q: searchQuery || undefined,
      location: selectedLocation || undefined,
    }).slice(0, activeTab !== "All" ? 6 : undefined);
  }, [liveCreatives, activeTab, selectedLocation, searchQuery]);

  // Don't render section at all when no partners exist
  if (liveCreatives.length === 0) return null;

  const locationLabel = selectedLocation !== "All South India" ? selectedLocation : null;

  return (
    <section id="creatives-section" className="py-16 lg:py-24 bg-muted/30">
      <div className="container-page space-y-8">

        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Creative Partners Network
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Meet our creative partners
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground leading-relaxed">
              Verified photographers, henna artists, makeup specialists, hamper makers and cake bakers — browse profiles and book directly.
            </p>
          </div>
          <a
            href={getWhatsAppUrl("Hi ShapeMyMoment Team! I would like to inquire about creative partner services for my event.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs">
              <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
            </Button>
          </a>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border/80 pb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeTab === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground border border-border/40"
              }`}
            >
              <cat.icon className="h-4 w-4 shrink-0" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Location */}
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr] bg-card p-4 rounded-2xl border border-border shadow-xs">
          <div className="space-y-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Search by name, skill or category
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="e.g. Wedding, Bridal, Mehendi, Airbrush..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-input bg-background py-2.5 pl-9 pr-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" /> Your event location
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-xs font-bold text-foreground focus:outline-none cursor-pointer"
            >
              {ALL_MAJOR_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>📍 {loc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((creative) => {
              const hasReviews = Number(creative.reviewCount) > 0;
              return (
                <motion.div
                  key={creative.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-muted">
                    <Image
                      src={creative.coverImage || creative.profilePhoto}
                      alt={creative.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <Badge className="absolute left-3 top-3 bg-black/60 text-white backdrop-blur-md text-[10px]">
                      {creative.category}
                    </Badge>
                    {creative.verified && (
                      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-blue-600/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                        <BadgeCheck className="h-3 w-3" /> Verified
                      </div>
                    )}
                  </div>

                  <div className="relative flex flex-1 flex-col p-5 pt-0">
                    <div className="-mt-8 mb-3 flex items-end justify-between">
                      <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-4 border-background bg-background shadow-md">
                        <Image src={creative.profilePhoto} alt={creative.name} fill className="object-cover" />
                      </div>
                      {hasReviews && (
                        <div className="flex items-center gap-1.5 rounded-full border border-border bg-background/95 px-2.5 py-1 text-xs font-bold text-foreground shadow-xs">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>{creative.rating.toFixed(1)}</span>
                          <span className="text-[10px] text-muted-foreground">({creative.reviewCount})</span>
                        </div>
                      )}
                    </div>

                    <h3 className="text-base font-bold tracking-tight text-foreground group-hover:text-primary transition">
                      {creative.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                      {creative.location}
                    </p>
                    {creative.bio && (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {creative.bio}
                      </p>
                    )}
                    {creative.specializations.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {creative.specializations.slice(0, 3).map((skill: string) => (
                          <span key={skill} className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 border-t border-border/60 pt-3.5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-muted-foreground">Starting Rate</p>
                          <p className="text-sm font-extrabold text-foreground">
                            {creative.startingPrice ? formatCurrency(creative.startingPrice) : "On request"}
                          </p>
                        </div>
                        {creative.availability === "Booked" ? (
                          <span className="text-[10px] font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">🔴 Booked</span>
                        ) : creative.availability === "Limited" ? (
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">🟡 Limited</span>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">🟢 Available</span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={getWhatsAppUrl(`Hi ${creative.name}! I found you on ShapeMyMoment and would like to inquire about your ${creative.category} services.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full"
                        >
                          <Button size="sm" className="w-full h-9 px-2 text-xs font-bold gap-1 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs">
                            <MessageCircle className="h-3.5 w-3.5" /> Chat
                          </Button>
                        </a>
                        <Link href={`/creatives/${creative.slug}`} prefetch={true}>
                          <Button size="sm" variant="outline" className="w-full h-9 px-2 text-xs font-bold gap-1">
                            Profile <ArrowUpRight className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filtered.length === 0 && liveCreatives.length > 0 && (
            <div className="col-span-full rounded-2xl border border-border bg-card p-10 text-center space-y-4">
              <div className="flex justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                  <MessageCircle className="h-7 w-7" />
                </span>
              </div>
              <div>
                <p className="text-base font-extrabold text-foreground">
                  No partners found{locationLabel ? ` in ${locationLabel}` : ""}
                </p>
                <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">
                  We&apos;re growing our network fast.{locationLabel ? ` We'll personally help you find the right partner in ${locationLabel}.` : " Chat with us and we'll find the right match."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppUrl(`Hi ShapeMyMoment! I am looking for a ${activeTab !== "All" ? activeTab.toLowerCase() : "creative partner"} in ${locationLabel || "South India"} for my event. Can you help?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-bold">
                    <MessageCircle className="h-4 w-4" /> Find My Partner via WhatsApp
                  </Button>
                </a>
                <Button variant="outline" size="sm" onClick={() => { setActiveTab("All"); setSearchQuery(""); setSelectedLocation("All South India"); }}>
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Simple bottom CTA */}
        {filtered.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
            <p className="text-sm font-semibold text-foreground">
              Need help choosing the right creative partner for your event?
            </p>
            <a
              href={getWhatsAppUrl("Hi ShapeMyMoment Team! I need help choosing the right creative partner for my event.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-bold text-xs shrink-0">
                <MessageCircle className="h-4 w-4" /> Chat with Our Team
              </Button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
