"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  ClipboardList,
  Users,
  PartyPopper,
  ShieldCheck,
  HandCoins,
  MessageSquareWarning,
  Heart,
  MapPin,
  Plane,
  BadgeCheck,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { FadeIn, HoverLift, StaggerContainer, StaggerItem } from "@/components/animations/motion";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { DemoPackage, DemoReview } from "@/lib/data";
import { QuickEnquiryPopup } from "@/components/home/quick-enquiry-popup";

const steps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Tell Us Your Vision",
    text: "Share the occasion, date, budget and what you imagine.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "We Build Your Plan",
    text: "We craft a customized package, negotiate vendors and send you a clear quote.",
  },
  {
    icon: Users,
    step: "03",
    title: "We Arrange Everything",
    text: "Vendors, décor, photography, catering — coordinated for you.",
  },
  {
    icon: PartyPopper,
    step: "04",
    title: "You Enjoy the Moment",
    text: "Show up, celebrate, and leave the stress with us.",
  },
];

export function WhatWeDo() {
  return (
    <section className="section-padding bg-muted/40">
      <div className="container-page">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">How it works</p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">From idea to celebration</h2>
        </div>

        {/* Mobile: vertical stack. Tablet+: horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-4 lg:overflow-visible">
          {steps.map((step, i) => (
            <div
              key={step.step}
              className="snap-start shrink-0 w-[72vw] sm:w-auto relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-9 left-full w-4 h-px bg-border z-10" />
              )}
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-extrabold text-xs">
                  {step.step}
                </span>
                <step.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <h3 className="text-sm font-extrabold text-foreground mb-1">{step.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link href="/plan-event">
            <Button className="font-bold gap-2">
              Start Planning <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Every detail handled for you",
    text: "From vendor calls to day-of coordination — we manage every moving part so you can be fully present at your own celebration.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: HandCoins,
    title: "Transparent pricing, no surprises",
    text: "We know the real market rates and negotiate firmly on your behalf. What you see is what you pay — nothing hidden, nothing inflated.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: MessageSquareWarning,
    title: "We handle conflicts so you don't have to",
    text: "Last-minute issues and vendor disputes are our problem, not yours. We step in immediately and get things back on track.",
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: Heart,
    title: "Memories that last a lifetime",
    text: "We care deeply about the moment you're creating. Our team brings personal attention, creativity and heart to every celebration.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: BadgeCheck,
    title: "We know our partners personally",
    text: "Every creative in our network is someone we have worked with, observed and trust. We know their strengths, their style and how they perform under pressure — so we match you with exactly the right person, not just whoever is available.",
    color: "bg-blue-500/10 text-blue-600",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-page">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Why ShapeMyMoment</p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Your celebration, stress-free
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
            Planning an event takes hundreds of hours and endless phone calls. We carry that weight so you don&apos;t have to.
          </p>
        </div>
        <StaggerContainer className="grid gap-4 sm:grid-cols-2">
          {trustPoints.map((pt) => (
            <StaggerItem key={pt.title}>
              <HoverLift>
                <div className="h-full flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${pt.color}`}>
                    <pt.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-foreground">{pt.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{pt.text}</p>
                  </div>
                </div>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function HoneymoonSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="container-page">
        <div className="rounded-3xl overflow-hidden border border-border bg-card shadow-xs">
          <div className="grid lg:grid-cols-2">
            {/* Text */}
            <div className="p-7 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-4 w-fit">
                <MapPin className="h-3.5 w-3.5" /> New · Launched in Wayanad
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-balance">
                Honeymoon & Couple Trips
                <span className="block text-primary mt-1">crafted just for you</span>
              </h2>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
                From the moment you leave home to the moment you return — we plan every detail of your honeymoon or couple escape. Stays, experiences, surprises, photography. All in Wayanad&apos;s most beautiful spots and beyond.
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "Personalized itinerary from your home city",
                  "Curated stays — resorts, tree houses, plantation stays",
                  "Surprise moments & romantic setups",
                  "On-ground support throughout the trip",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-foreground font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href="https://wa.me/918089909386?text=Hi%20ShapeMyMoment!%20I%27m%20interested%20in%20a%20custom%20honeymoon%20or%20couple%20trip%20package.%20Can%20you%20share%20the%20details%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition w-full sm:w-auto justify-center sm:justify-start"
                >
                  <Plane className="h-4 w-4" /> Enquire on Custom Honeymoon Plans
                </a>
              </div>
            </div>

            {/* 3-image collage */}
            <div className="grid grid-cols-2 grid-rows-2 min-h-[280px] lg:min-h-0">
              {/* Left — tall, spans both rows */}
              <div className="relative row-span-2 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80"
                  alt="Misty forest Wayanad"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              {/* Top right */}
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80"
                  alt="Private resort pool Wayanad"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              {/* Bottom right */}
              <div className="relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6a5e62eb?w=600&q=80"
                  alt="Romantic couple moment"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
                <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-black/60 backdrop-blur-sm px-2 py-1 text-white text-[10px] font-bold text-center">
                  Wayanad · Kerala
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedPackages({ packages }: { packages: DemoPackage[] }) {
  if (packages.length === 0) return null;

  return (
    <section className="section-padding bg-muted/40">
      <div className="container-page">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Packages</p>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Start with a package</h2>
            <p className="mt-1 text-sm text-muted-foreground">Customized to your budget and vision.</p>
          </div>
          <Link href="/packages" className="shrink-0">
            <Button variant="ghost" size="sm" className="text-xs font-bold gap-1">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:overflow-visible">
          {packages.slice(0, 3).map((pkg, i) => (
            <FadeIn key={pkg.id} delay={i * 0.08}>
              <HoverLift>
                <article className="snap-start shrink-0 w-[80vw] sm:w-auto flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={pkg.images[0]}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                      sizes="(max-width:1024px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-extrabold text-sm">{pkg.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{pkg.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {pkg.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex items-start gap-1.5 text-xs text-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" /> {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4">
                      <p className="text-xs text-muted-foreground mb-2">
                        Starting from <span className="line-through">{formatCurrency(pkg.startingPrice)}</span>{" "}
                        <span className="text-emerald-600 font-bold">— Your Budget</span>
                      </p>
                      <Link href={`/plan-event?package=${pkg.slug}`}>
                        <Button size="sm" className="w-full font-bold text-xs">Customize Package</Button>
                      </Link>
                    </div>
                  </div>
                </article>
              </HoverLift>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection({ reviews }: { reviews: DemoReview[] }) {
  if (reviews.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container-page">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Reviews</p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Moments people loved</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:overflow-visible">
          {reviews.slice(0, 6).map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.05}>
              <article className="snap-start shrink-0 w-[80vw] sm:w-auto h-full rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  {"avatar" in review && review.avatar ? (
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={36}
                      height={36}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary">
                      {review.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold">{review.name}</p>
                    <p className="text-[10px] text-muted-foreground">{review.eventType}</p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-amber-500">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">&ldquo;{review.review}&rdquo;</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="section-padding">
      <div className="container-page">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
            <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative text-2xl font-extrabold tracking-tight sm:text-3xl text-balance">
              Your celebration shouldn&apos;t feel like another project.
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm text-white/80">
              Tell us what you&apos;re planning. We&apos;ll take it from there.
            </p>
            <div className="relative mt-6">
              <Link href="/plan-event">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold gap-2">
                  Plan My Event <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const ACTIVE_LOCATIONS = [
  { name: "Wayanad", tag: "Our home base", events: "Weddings, Proposals, Honeymoon Trips" },
  { name: "Kozhikode", tag: "Growing fast", events: "Weddings, Engagements, Birthdays" },
  { name: "Kochi", tag: "Available", events: "Corporate, Weddings, Photography" },
  { name: "Kannur", tag: "Available", events: "Engagements, Birthdays, Henna" },
  { name: "Thrissur", tag: "Available", events: "Weddings, Makeup, Cake" },
  { name: "Bengaluru", tag: "Available", events: "Corporate, Birthdays, Photography" },
];

export function EventLocationsSection() {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  return (
    <section className="section-padding">
      <div className="container-page">
        <FadeIn>
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Where we operate</p>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Events happening near you</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tap your location to get a quick custom quote</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ACTIVE_LOCATIONS.map((loc, i) => (
            <FadeIn key={loc.name} delay={i * 0.05}>
              <button
                type="button"
                onClick={() => setActiveLocation(loc.name)}
                className="group w-full rounded-2xl border border-border bg-card p-4 text-left hover:border-primary/50 hover:shadow-md transition space-y-1.5"
              >
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-extrabold text-foreground group-hover:text-primary transition">{loc.name}</span>
                </div>
                <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">{loc.tag}</span>
                <p className="text-[11px] text-muted-foreground leading-snug">{loc.events}</p>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeLocation && (
          <QuickEnquiryPopup
            initialLocation={activeLocation}
            onClose={() => setActiveLocation(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
