import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { LocationPopup } from "@/components/layout/location-popup";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { absoluteUrl } from "@/lib/utils";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0b12" },
  ],
  width: "device-width",
  initialScale: 1,
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shapemymoment.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ShapeMyMoment — Wedding, Event Planning & All Celebrations South India",
    template: "%s | ShapeMyMoment",
  },
  description:
    "South India's growing event management platform for weddings, engagements, birthday surprises, corporate events, photography, videography, mehndi artists, makeup, decor, rentals and more. We negotiate, plan and guarantee results. You enjoy — we handle everything.",
  keywords: [
    // Core brand
    "ShapeMyMoment",
    "shape my moment",
    // Wedding & engagement
    "wedding planner South India",
    "wedding planner Kerala",
    "wedding planner Wayanad",
    "wedding planner Kalpetta",
    "wedding planner Calicut",
    "wedding planner Kozhikode",
    "engagement planner Kerala",
    "engagement ceremony planner South India",
    "wedding event management Kerala",
    "wedding negotiation platform",
    "wedding vendor negotiation",
    "best wedding planner Kerala",
    // Photography
    "wedding photographer Kerala",
    "wedding photographer Wayanad",
    "event photographer South India",
    "candid wedding photographer Kerala",
    "professional event photography Kerala",
    "pre-wedding shoot Kerala",
    "engagement photography Kerala",
    "birthday photography Kerala",
    // Videography
    "wedding videography Kerala",
    "wedding videographer South India",
    "event videography Kerala",
    "birthday video making Kerala",
    "cinematic wedding video Kerala",
    "drone videography event Kerala",
    // Mehndi / Mehndi Artist
    "mehndi artist Kerala",
    "mehandi artist South India",
    "bridal mehndi artist Kerala",
    "henna artist Kerala",
    "mehndi artist Wayanad",
    "mehndi artist for wedding Kerala",
    "best mehndi artist Kerala",
    // Birthday surprises
    "birthday surprise planner Kerala",
    "birthday party planner Kerala",
    "surprise birthday event Kerala",
    "birthday decoration Kerala",
    "birthday party organiser South India",
    "birthday balloon decoration Kerala",
    "birthday cake and decor Kerala",
    // Event types
    "event management company Kerala",
    "event planning South India",
    "corporate event management Kerala",
    "naming ceremony planner Kerala",
    "baby shower planner Kerala",
    "anniversary event planner Kerala",
    "reception party planner Kerala",
    "farewell event planner Kerala",
    "house warming ceremony planner Kerala",
    "first birthday planner Kerala",
    // Makeup artist
    "makeup artist Kerala",
    "bridal makeup artist Kerala",
    "makeup artist for wedding South India",
    "professional makeup artist Wayanad",
    // Decor & Floral
    "event decor services Kerala",
    "wedding decoration Kerala",
    "floral decoration wedding Kerala",
    "stage decoration Kerala",
    "balloon decoration Kerala",
    "mandap decoration Kerala",
    // Rentals
    "event equipment rentals Kerala",
    "sound system rental Kerala",
    "light rental event Kerala",
    "tent rental Kerala",
    "wedding furniture rental South India",
    // Gift & Hampers
    "artisan gift hampers Kerala",
    "wedding gift hampers South India",
    "event gift boxes Kerala",
    // Location
    "event planner Kalpetta",
    "event planner Wayanad",
    "event planner Calicut",
    "event planner Kozhikode",
    "event planner Thrissur",
    "event planner Ernakulam",
    "event planner Palakkad",
    "event planner Manjeri",
    "event planner Malappuram",
    // Value
    "guaranteed event results",
    "end to end event management",
    "custom event packages India",
    "affordable wedding planner India",
    "all in one event management platform",
    "event negotiation South India",
  ],
  authors: [{ name: "ShapeMyMoment Team", url: siteUrl }],
  creator: "ShapeMyMoment",
  publisher: "ShapeMyMoment",
  category: "Wedding & Event Planning",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/"),
    siteName: "ShapeMyMoment",
    title: "ShapeMyMoment — Wedding, Events, Photography & More South India",
    description:
      "South India's growing event platform — weddings, engagements, birthday surprises, photography, videography, mehndi artists, makeup, decor, rentals & more. We negotiate, plan & guarantee results.",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "ShapeMyMoment — South India's Premier Wedding & Event Planning Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShapeMyMoment — Wedding, Events & All Celebrations South India",
    description:
      "Weddings, engagements, birthday surprises, photography, videography, mehndi, makeup, decor & rentals across South India. Guaranteed results.",
    images: [absoluteUrl("/opengraph-image")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  verification: {
    // Add your Google Search Console verification token here once you have it
    // google: "your-google-site-verification-token",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EventPlanner", "LocalBusiness", "Organization"],
      "@id": absoluteUrl("#organization"),
      name: "ShapeMyMoment",
      alternateName: "Shape My Moment",
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.svg"),
        width: 512,
        height: 512,
      },
      image: absoluteUrl("/opengraph-image"),
      description:
        "South India's growing wedding and event management platform. We plan, negotiate, and execute weddings, engagements, birthday parties, corporate events, photography, decor and rentals. Guaranteed results.",
      email: "hello@shapemymoment.com",
      telephone: "+91-80899-09386",
      priceRange: "₹₹ - ₹₹₹",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kalpetta",
        addressRegion: "Kerala",
        postalCode: "673121",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "11.6103",
        longitude: "76.0827",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Kerala" },
        { "@type": "AdministrativeArea", name: "Tamil Nadu" },
        { "@type": "AdministrativeArea", name: "Karnataka" },
        { "@type": "AdministrativeArea", name: "South India" },
      ],
      slogan: "You enjoy the moment. We handle everything else.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Wedding, Event & Creative Services South India",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Planning & Management" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Engagement Ceremony Planning" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Birthday Party & Surprise Planning" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Event Management" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Naming Ceremony & Baby Shower Planning" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Photography" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Videography & Cinematic Films" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mehndi & Henna Artist Services" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bridal Makeup Artist Services" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Event Decor & Floral Arrangements" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stage & Balloon Decoration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Event Equipment & Furniture Rentals" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gift Hampers & Custom Gifting" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vendor Negotiation & Coordination" } },
        ],
      },
      sameAs: [
        "https://www.instagram.com/shapemymoment",
        "https://www.facebook.com/shapemymoment",
      ],
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("#website"),
      url: absoluteUrl("/"),
      name: "ShapeMyMoment",
      description: "South India's growing wedding & event management platform",
      publisher: { "@id": absoluteUrl("#organization") },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${absoluteUrl("/photographers")}?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

// Inline Anti-FOWT Script to inject dark mode class synchronously before render
const themeInitializerScript = `
  (function() {
    try {
      var saved = localStorage.getItem('smm_theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={plusJakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializerScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SiteHeader />
          <main className="min-h-[70vh]">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
          <LocationPopup />
          <Toaster richColors position="top-right" closeButton />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
