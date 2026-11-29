import type { Metadata } from "next";
import { PhotographerDirectory } from "@/components/photographers/directory";
import { getLiveCreativesFromDb } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Wedding Photographers, Videographers & Mehndi Artists South India — Book Now",
  description:
    "Find and book verified wedding photographers, videographers, mehndi artists, bridal makeup artists and event creatives across Kerala and South India. Browse portfolios, compare packages — or include them in your full ShapeMyMoment event plan.",
  keywords: [
    // Photography
    "wedding photographer Kerala",
    "event photographer South India",
    "wedding photographer Wayanad",
    "photographer Kalpetta",
    "candid wedding photographer Kerala",
    "best wedding photographers Kerala",
    "affordable event photographer Kerala",
    "pre-wedding shoot Kerala",
    "birthday photographer Kerala",
    "engagement photographer Kerala",
    // Videography
    "wedding videographer Kerala",
    "event videography South India",
    "cinematic wedding video Kerala",
    "birthday video making Kerala",
    "drone videography Kerala",
    // Mehndi
    "mehndi artist Kerala",
    "bridal mehndi artist Kerala",
    "mehandi artist South India",
    "henna artist for wedding Kerala",
    "best mehndi artist Wayanad",
    // Makeup
    "bridal makeup artist Kerala",
    "makeup artist for events South India",
    // General
    "book creative artist Kerala",
    "event creative booking South India",
  ],
  alternates: { canonical: absoluteUrl("/photographers") },
  openGraph: {
    title: "Photographers, Videographers & Mehndi Artists South India | ShapeMyMoment",
    description:
      "Browse verified wedding photographers, videographers, mehndi artists and makeup artists across Kerala & South India. Book the right creative for your celebration.",
    images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function PhotographersPage() {
  const photographers = await getLiveCreativesFromDb();

  return (
    <div className="section-padding pt-10">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Photographer marketplace
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Find the perfect photographer
          </h1>
          <p className="mt-3 text-muted-foreground">
            Browse portfolios, compare packages and request the right creative —
            or let ShapeMyMoment include photography in your full event plan.
          </p>
        </div>
        <PhotographerDirectory initial={[...photographers]} />
      </div>
    </div>
  );
}
