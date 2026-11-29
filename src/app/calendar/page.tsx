import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { CalendarPageClient } from "@/components/calendar/calendar-page";

export const metadata: Metadata = {
  title: "Event Calendar — Availability & Bookings",
  description:
    "Check ShapeMyMoment's event calendar for available dates across South India. Plan your wedding, engagement, birthday or any event on the right date.",
  alternates: { canonical: absoluteUrl("/calendar") },
  openGraph: {
    title: "ShapeMyMoment Event Calendar — Check Available Dates",
    description:
      "Browse available event dates and check our booking calendar. Plan your wedding, engagement or celebration on the perfect day.",
    images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
  },
};

export default function CalendarPage() {
  return <CalendarPageClient />;
}
