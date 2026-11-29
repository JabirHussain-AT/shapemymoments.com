import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Join Our Network",
  robots: { index: false, follow: false },
};

export default function CreativeRegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center section-padding bg-muted/20">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <ShieldCheck className="h-8 w-8" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight">Join ShapeMyMoment Network</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our team personally onboards and manages every creative partner profile.
            Get in touch and we&apos;ll set you up — photographers, videographers, mehndi artists,
            makeup artists, decorators and more are welcome.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <a
            href="mailto:help@shapemymoment.com?subject=I%20want%20to%20join%20ShapeMyMoment%20Creative%20Network"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> Email to Join
          </a>
          <a
            href="https://wa.me/918089909386?text=Hi%20ShapeMyMoment!%20I%20want%20to%20join%20your%20creative%20network%20as%20a%20partner."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            WhatsApp to Enquire
          </a>
        </div>
        <Link href="/" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
