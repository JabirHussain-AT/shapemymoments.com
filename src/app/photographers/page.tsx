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

const CATEGORY_PARAM_MAP: Record<string, string> = {
  photographers: "photo",
  henna: "henna",
  makeup: "makeup",
  hampers: "hamper",
  cakes: "cake",
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory = CATEGORY_PARAM_MAP[category?.toLowerCase() ?? ""] ?? "all";
  const partners = await getLiveCreativesFromDb();

  return (
    <div className="pt-6 pb-16">
      <div className="container-page">
        <div className="mb-8">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-primary">Explore</p>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Find your creative partner
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground max-w-xl">
            Verified photographers, henna artists, makeup specialists, hamper makers and cake bakers across South India — browse, enquire and book.
          </p>
        </div>
        <PhotographerDirectory initial={[...partners]} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
