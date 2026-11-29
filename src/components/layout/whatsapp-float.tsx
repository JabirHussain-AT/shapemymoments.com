"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "@/lib/utils";

const NUDGE_MESSAGES = [
  "Still confused? Chat with us!",
  "Need help choosing?",
  "We'll find the perfect match!",
  "Questions? We're here!",
  "Let us help you plan!",
];

export function WhatsAppFloat() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [nudge, setNudge] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDashboard =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/creative/dashboard");

  useEffect(() => {
    if (isDashboard) return;
    const schedule = () => {
      const delay = 20000 + Math.random() * 25000;
      timerRef.current = setTimeout(() => {
        setNudge(NUDGE_MESSAGES[Math.floor(Math.random() * NUDGE_MESSAGES.length)]);
        setTimeout(() => { setNudge(null); schedule(); }, 6000);
      }, delay);
    };
    schedule();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isDashboard]);

  if (isDashboard) return null;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-5">
      <AnimatePresence>
        {nudge && (
          <motion.div
            key={nudge}
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl rounded-br-sm bg-white border border-border shadow-lg px-3 py-2 text-xs font-semibold text-foreground max-w-[180px] text-right"
          >
            {nudge}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={getWhatsAppUrl("Hi ShapeMyMoment! I'd like to plan an event.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ring-4 ring-whatsapp/20"
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={reduce ? undefined : { scale: 1, opacity: 1, y: [0, -4, 0] }}
        transition={
          reduce
            ? undefined
            : {
                scale: { type: "spring", stiffness: 260, damping: 18 },
                y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={reduce ? undefined : { scale: 1.08 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
      >
        <MessageCircle className="h-5 w-5" fill="currentColor" />
      </motion.a>
    </div>
  );
}
