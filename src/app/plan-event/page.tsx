import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanEventWizard } from "@/components/forms/plan-event-wizard";
import { LoadingSpinner } from "@/components/ui/section";
import { absoluteUrl } from "@/lib/utils";
import { PlanEventAtmosphere } from "@/components/forms/plan-event-atmosphere";

export const metadata: Metadata = {
  title: "Plan Your Wedding or Event — Free Custom Quote | ShapeMyMoment",
  description:
    "Tell us your vision, budget and date — ShapeMyMoment plans, negotiates and executes your wedding, engagement, birthday or any event across South India. Get a free custom quote. Guaranteed results.",
  keywords: [
    "plan wedding South India",
    "event planning quote Kerala",
    "free event planning consultation Kerala",
    "wedding planning enquiry Kerala",
    "plan engagement ceremony Kerala",
    "plan birthday surprise Kerala",
    "book photographer Kerala",
    "book mehndi artist Kerala",
    "book videographer event Kerala",
    "book makeup artist event Kerala",
    "event planning request South India",
    "event vendor booking Kerala",
    "wedding decor booking Kerala",
  ],
  alternates: { canonical: absoluteUrl("/plan-event") },
  openGraph: {
    title: "Plan Your Wedding or Event | Free Quote | ShapeMyMoment",
    description:
      "Tell us what you're celebrating. We'll handle the planning, negotiation and execution. Free custom quote — weddings, engagements, birthdays & more across South India.",
    images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
  },
};

export default function PlanEventPage() {
  return (
    <div className="relative section-padding pt-10">
      <PlanEventAtmosphere />
      <div className="container-page relative">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Custom event planning &amp; WhatsApp Concierge
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Plan Your Event
          </h1>
          <p className="mt-3 text-muted-foreground">
            Tell us what you want — ShapeMyMoment takes care of the rest.
          </p>

        </div>
        <Suspense
          fallback={
            <div className="flex justify-center py-20">
              <LoadingSpinner />
            </div>
          }
        >
          <PlanEventWizard />
        </Suspense>

        {/* Direct WhatsApp Callout Banner — shown after the form */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="inline-flex w-full flex-wrap items-center justify-center gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-5 py-4 text-emerald-900 shadow-xs dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-lg">
              💬
            </span>
            <div className="text-left text-xs sm:text-sm">
              <p className="font-extrabold">Prefer a quick call or WhatsApp?</p>
              <a
                href="https://wa.me/918089909386?text=Hi%20ShapeMyMoment!%20I%20want%20to%20plan%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 underline hover:text-emerald-800 dark:text-emerald-400"
              >
                +91 80899 09386
              </a>
            </div>
            <a
              href="https://wa.me/918089909386?text=Hi%20ShapeMyMoment!%20I%20want%20to%20plan%20an%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
