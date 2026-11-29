"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const STATUSES = ["NEW", "IN_PROGRESS", "QUOTED", "COMPLETED", "CANCELLED"] as const;

const STATUS_STYLES: Record<string, string> = {
  NEW: "bg-blue-500/15 text-blue-700 border-blue-500/30",
  IN_PROGRESS: "bg-amber-500/15 text-amber-700 border-amber-500/30",
  QUOTED: "bg-purple-500/15 text-purple-700 border-purple-500/30",
  COMPLETED: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  CANCELLED: "bg-rose-500/15 text-rose-700 border-rose-500/30",
};

export function EventRequestStatusClient({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [updating, setUpdating] = useState(false);

  const updateStatus = async (next: string) => {
    if (next === status) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/event-requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || "Failed");
      setStatus(next);
      toast.success(`Status updated to ${next}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Status</p>
      <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${STATUS_STYLES[status] || "bg-muted text-muted-foreground"}`}>
        {status}
      </span>
      <div className="grid grid-cols-1 gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            disabled={updating || s === status}
            onClick={() => updateStatus(s)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              s === status
                ? "border-primary/40 bg-primary/10 text-primary cursor-default"
                : "border-border bg-background hover:bg-muted"
            }`}
          >
            {s === status ? `${s} (current)` : `Mark ${s}`}
          </button>
        ))}
      </div>
    </div>
  );
}
