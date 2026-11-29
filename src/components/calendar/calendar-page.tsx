"use client";

import { useState, useCallback, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Copy,
  CheckCheck,
  CalendarDays,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/utils";

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

type DayStatus = "available" | "booked" | "limited" | "today";

function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function getDayStatus(
  date: Date,
  bookedSet: Set<string>,
  limitedSet: Set<string>
): DayStatus {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  if (d.getTime() === today.getTime()) return "today";
  if (d < today) return "booked";
  const key = toDateKey(d);
  if (bookedSet.has(key)) return "booked";
  if (limitedSet.has(key)) return "limited";
  return "available";
}

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startDay = first.getDay();
  const days: (Date | null)[] = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
  return days;
}

export function CalendarPageClient() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [copied, setCopied] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [bookedSet, setBookedSet] = useState<Set<string>>(new Set());
  const [limitedSet, setLimitedSet] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch("/api/event-requests")
      .then((r) => r.json())
      .then((json) => {
        const booked = new Set<string>();
        const limited = new Set<string>();
        const items: Array<{ eventDate?: string; status?: string }> =
          Array.isArray(json.data) ? json.data : [];
        for (const item of items) {
          if (!item.eventDate) continue;
          const d = new Date(item.eventDate);
          const key = toDateKey(d);
          const s = (item.status || "").toUpperCase();
          if (s === "CONFIRMED" || s === "COMPLETED") {
            booked.add(key);
          } else if (s === "NEW" || s === "QUOTED" || s === "PENDING") {
            limited.add(key);
          }
        }
        setBookedSet(booked);
        setLimitedSet(limited);
      })
      .catch(() => {/* silently ignore if API unavailable */});
  }, []);

  const days = buildCalendar(year, month);

  const prev = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };
  const next = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  const shareUrl = typeof window !== "undefined"
    ? `https://shapemymoment.com/calendar`
    : "https://shapemymoment.com/calendar";

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      await navigator.share({ title: "ShapeMyMoment Event Calendar", url: shareUrl });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [shareUrl]);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [shareUrl]);

  const formatSelected = selectedDate
    ? selectedDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : null;

  const whatsappMsg = selectedDate
    ? `Hi ShapeMyMoment! I want to plan an event on ${formatSelected}. Can you check availability?`
    : `Hi ShapeMyMoment! I would like to check event availability and book a date.`;

  return (
    <div className="section-padding pt-10">
      <div className="container-page max-w-3xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Event Calendar
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Check Available Dates
            </h1>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              Browse our calendar, pick your date, and let us plan your perfect event.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs font-semibold h-9"
              onClick={handleCopy}
            >
              {copied ? <CheckCheck className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Copy Link"}
            </Button>
            <Button
              size="sm"
              className="gap-1.5 text-xs font-semibold h-9"
              onClick={handleShare}
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </Button>
          </div>
        </div>

        {/* Shareable URL strip */}
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-2.5">
          <CalendarDays className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="text-xs text-muted-foreground font-medium truncate">{shareUrl}</span>
          <button
            onClick={handleCopy}
            className="ml-auto shrink-0 text-[11px] font-bold text-primary hover:underline"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>

        {/* Legend */}
        <div className="mb-5 flex flex-wrap items-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-500 inline-block" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-amber-400 inline-block" /> Limited Slots
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-muted-foreground/30 inline-block" /> Unavailable / Past
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-primary inline-block" /> Today
          </span>
        </div>

        {/* Calendar card */}
        <div className="rounded-3xl border border-border bg-card shadow-xs overflow-hidden">
          {/* Month nav */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <button
              onClick={prev}
              className="h-9 w-9 rounded-xl flex items-center justify-center border border-border bg-background hover:bg-muted transition"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="text-base font-extrabold tracking-tight">
              {MONTHS[month]} {year}
            </h2>
            <button
              onClick={next}
              className="h-9 w-9 rounded-xl flex items-center justify-center border border-border bg-background hover:bg-muted transition"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-border bg-muted/30">
            {DAYS.map((d) => (
              <div key={d} className="py-2.5 text-center text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 p-3 gap-1">
            {days.map((date, i) => {
              if (!date) return <div key={`empty-${i}`} />;
              const status = getDayStatus(date, bookedSet, limitedSet);
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              const isPast = status === "booked" && date < new Date();
              return (
                <button
                  key={date.toISOString()}
                  disabled={isPast}
                  onClick={() => setSelectedDate(isSelected ? null : date)}
                  className={`
                    relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-bold transition
                    ${isSelected ? "ring-2 ring-primary ring-offset-1 bg-primary text-primary-foreground" : ""}
                    ${!isSelected && status === "today" ? "bg-primary/15 text-primary" : ""}
                    ${!isSelected && status === "available" ? "hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-foreground" : ""}
                    ${!isSelected && status === "limited" ? "hover:bg-amber-50 dark:hover:bg-amber-900/20 text-foreground" : ""}
                    ${!isSelected && isPast ? "text-muted-foreground/40 cursor-not-allowed" : ""}
                    ${!isSelected && status === "booked" && !isPast ? "text-foreground hover:bg-muted/60" : ""}
                  `}
                >
                  {date.getDate()}
                  {!isPast && !isSelected && (
                    <span
                      className={`absolute bottom-1 h-1.5 w-1.5 rounded-full ${
                        status === "today" ? "bg-primary" :
                        status === "available" ? "bg-emerald-500" :
                        status === "limited" ? "bg-amber-400" : "bg-muted-foreground/25"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected date action */}
        {selectedDate && (
          <div className="mt-5 rounded-2xl border border-primary/30 bg-primary/5 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Selected Date</p>
              <p className="mt-1 text-lg font-extrabold text-foreground">{formatSelected}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Tap below to check availability with our team</p>
            </div>
            <a
              href={getWhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-bold">
                <MessageCircle className="h-4 w-4" /> Check Date Availability
              </Button>
            </a>
          </div>
        )}

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-muted/40 border border-border p-5 text-center space-y-3">
          <p className="text-sm font-bold text-foreground">Don&apos;t see your date? All bookings are handled personally.</p>
          <a
            href={getWhatsAppUrl("Hi ShapeMyMoment! I want to plan an event and check availability for my date.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" className="gap-2 font-bold">
              <MessageCircle className="h-4 w-4" /> WhatsApp for Custom Dates
            </Button>
          </a>
          <p className="text-[11px] text-muted-foreground">
            🇮🇳 Made with love in Kerala — shapemymoment.com
          </p>
        </div>
      </div>
    </div>
  );
}
