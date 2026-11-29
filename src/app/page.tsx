import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/hero-section";
import {
  WhatWeDo,
  EventTypesGrid,
  FeaturedPackages,
  ReviewsSection,
  FinalCta,
} from "@/components/home/home-sections";
import { CreativeShowcase } from "@/components/home/creative-showcase";
import {
  getDemoEventTypes,
  getLivePackagesFromDb,
  getLiveReviewsFromDb,
  getLiveCreativesFromDb,
} from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ShapeMyMoment — Wedding, Event, Photography & All Celebrations South India",
  description:
    "South India's growing event management platform. We plan, negotiate & execute weddings, engagements, birthday surprises, corporate events, photography, videography, mehndi, makeup, decor & rentals. All in one place. Guaranteed results. You enjoy — we handle everything.",
  keywords: [
    // Wedding & engagement
    "wedding planner South India",
    "wedding planner Kerala",
    "engagement planner Kerala",
    "wedding event management Wayanad",
    "best wedding planner South India",
    // Photography & videography
    "wedding photographer Kerala",
    "event photographer South India",
    "wedding videography Kerala",
    "event videographer Kerala",
    "birthday photography Kerala",
    "candid photographer South India",
    // Mehndi
    "mehndi artist Kerala",
    "bridal mehndi artist Kerala",
    "mehandi artist South India",
    "henna artist for wedding Kerala",
    // Birthday surprises
    "birthday surprise planner Kerala",
    "birthday party organiser South India",
    "birthday decoration service Kerala",
    // Other events
    "corporate event management Kerala",
    "naming ceremony planner Kerala",
    "anniversary event planner Kerala",
    "baby shower planner Kerala",
    // Makeup
    "bridal makeup artist Kerala",
    "makeup artist for events South India",
    // Decor & rentals
    "wedding decoration Kerala",
    "event decor South India",
    "event equipment rental Kerala",
    // Platform value
    "event negotiation platform India",
    "affordable wedding planner India",
    "all in one event platform South India",
    "South India event network",
  ],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    title: "ShapeMyMoment — Wedding, Event & All Celebrations South India",
    description:
      "We plan, negotiate & guarantee results for weddings, engagements, birthdays, photography, videography, mehndi, makeup, decor & more across South India. One platform, zero stress.",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "ShapeMyMoment — South India Wedding & Event Planning",
      },
    ],
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const eventTypes = getDemoEventTypes();
  const packages = await getLivePackagesFromDb();
  const creatives = await getLiveCreativesFromDb();
  const reviews = await getLiveReviewsFromDb();

  return (
    <>
      <HeroSection />
      <CreativeShowcase creatives={[...creatives]} />
      <WhatWeDo />
      <EventTypesGrid types={[...eventTypes]} />
      <FeaturedPackages packages={[...packages]} />
      <ReviewsSection reviews={[...reviews]} />
      <FinalCta />
    </>
  );
}
