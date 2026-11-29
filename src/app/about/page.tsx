import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About ShapeMyMoment — Made with Love in Kerala",
  description:
    "ShapeMyMoment is South India's growing event management platform, made with love in Kerala. We plan, negotiate and execute weddings, engagements and all celebrations. Mission: make every moment effortless.",
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <div className="section-padding pt-10">
      <div className="container-page max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          About ShapeMyMoment
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Make celebrations effortless.
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            ShapeMyMoment exists because people spend too much time worrying
            about events instead of enjoying them.
          </p>
          <p>
            We bring planning, vendors, photography, rentals and future event
            products into one ecosystem — so you can hand over the stress and
            stay present for the moments that matter.
          </p>
          <p>
            We are not another event vendor directory. We are your event partner:
            we help you <strong className="text-foreground">plan</strong>,{" "}
            <strong className="text-foreground">source</strong>,{" "}
            <strong className="text-foreground">arrange</strong>,{" "}
            <strong className="text-foreground">coordinate</strong>,{" "}
            <strong className="text-foreground">manage</strong> and{" "}
            <strong className="text-foreground">celebrate</strong>.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Mission
            </p>
            <p className="mt-3 text-xl font-bold">Make celebrations effortless.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Vision
            </p>
            <p className="mt-3 text-xl font-bold">
              Become the trusted destination for planning and experiencing
              unforgettable moments.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link href="/plan-event">
            <Button size="lg">Plan My Event</Button>
          </Link>
          <Link href="/calendar">
            <Button size="lg" variant="outline">View Calendar</Button>
          </Link>
        </div>

        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground">
          <span>🇮🇳</span>
          <span>Made with love in Kerala</span>
          <span className="text-primary">❤️</span>
        </div>
      </div>
    </div>
  );
}
