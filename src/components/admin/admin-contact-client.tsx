"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { ContactLead } from "@/lib/data";

const STATUS_COLOR: Record<string, string> = {
  NEW: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
  READ: "bg-muted text-muted-foreground border-border",
  REPLIED: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  ARCHIVED: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
};

export function AdminContactClient({ leads: initial }: { leads: ContactLead[] }) {
  const [leads, setLeads] = useState(initial);
  const [updating, setUpdating] = useState<string | null>(null);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || "Failed to update");
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      toast.success(`Marked as ${status}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  const newCount = leads.filter((l) => l.status === "NEW").length;
  const repliedCount = leads.filter((l) => l.status === "REPLIED").length;

  return (
    <>
      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-[11px] font-bold uppercase text-muted-foreground">Total</p>
          <p className="mt-1 text-2xl font-black">{leads.length}</p>
        </div>
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4 text-center">
          <p className="text-[11px] font-bold uppercase text-blue-600 dark:text-blue-400">New</p>
          <p className="mt-1 text-2xl font-black text-foreground">{newCount}</p>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-center">
          <p className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">Replied</p>
          <p className="mt-1 text-2xl font-black text-foreground">{repliedCount}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-[11px] font-bold uppercase text-muted-foreground">Pending</p>
          <p className="mt-1 text-2xl font-black">{leads.length - repliedCount}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        {leads.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No contact messages yet. Form submissions from the Contact page appear here.
          </div>
        ) : (
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold w-[32%]">Message</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-border hover:bg-muted/30 transition">
                  <td className="px-4 py-3">
                    <p className="font-bold text-foreground">{lead.name}</p>
                    <a
                      href={`mailto:${lead.email}`}
                      className="text-xs text-primary hover:underline"
                    >
                      {lead.email}
                    </a>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {lead.phone ? (
                      <a
                        href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:underline font-semibold"
                      >
                        {lead.phone}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground max-w-xs">
                    <p className="line-clamp-3 leading-relaxed">{lead.message}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    <br />
                    <span className="text-[10px]">
                      {new Date(lead.createdAt).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        STATUS_COLOR[lead.status] ?? STATUS_COLOR.NEW
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <a
                        href={`mailto:${lead.email}?subject=Re: Your ShapeMyMoment enquiry&body=Hi ${lead.name},%0A%0A`}
                        className="inline-flex items-center rounded-lg border border-border bg-background px-2.5 py-1.5 text-[11px] font-bold hover:bg-muted transition"
                      >
                        Email
                      </a>
                      {lead.phone && (
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, "")}?text=Hi ${encodeURIComponent(lead.name)}! This is ShapeMyMoment team following up on your enquiry.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition"
                        >
                          WhatsApp
                        </a>
                      )}
                      {lead.status === "NEW" && (
                        <button
                          onClick={() => updateStatus(lead.id, "READ")}
                          disabled={updating === lead.id}
                          className="inline-flex items-center rounded-lg border border-border bg-background px-2.5 py-1.5 text-[11px] font-bold hover:bg-muted transition disabled:opacity-50"
                        >
                          Mark Read
                        </button>
                      )}
                      {lead.status !== "REPLIED" && lead.status !== "ARCHIVED" && (
                        <button
                          onClick={() => updateStatus(lead.id, "REPLIED")}
                          disabled={updating === lead.id}
                          className="inline-flex items-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition disabled:opacity-50"
                        >
                          {updating === lead.id ? "…" : "Mark Replied"}
                        </button>
                      )}
                      {lead.status !== "ARCHIVED" && (
                        <button
                          onClick={() => updateStatus(lead.id, "ARCHIVED")}
                          disabled={updating === lead.id}
                          className="inline-flex items-center rounded-lg border border-zinc-500/20 px-2.5 py-1.5 text-[11px] font-bold text-zinc-500 hover:bg-muted transition disabled:opacity-50"
                        >
                          Archive
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
