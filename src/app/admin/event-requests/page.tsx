import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { getLiveEventRequestsFromDb } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata = { title: "Event Requests", robots: { index: false } };

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-500/15 text-blue-700",
  IN_PROGRESS: "bg-amber-500/15 text-amber-700",
  QUOTED: "bg-purple-500/15 text-purple-700",
  COMPLETED: "bg-emerald-500/15 text-emerald-700",
  CANCELLED: "bg-rose-500/15 text-rose-700",
};

export default async function AdminEventRequestsPage() {
  const requests = await getLiveEventRequestsFromDb();

  return (
    <AdminShell title="Event Requests">
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        {requests.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No event requests yet. Customer submissions will appear here.
          </div>
        ) : (
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Budget</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-b border-border hover:bg-muted/20 transition">
                  <td className="px-4 py-3">
                    <p className="font-bold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.phone}</p>
                    <p className="text-[11px] font-mono text-muted-foreground">{r.requestId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{r.eventType}</p>
                    <p className="text-xs text-muted-foreground">{r.eventDate}</p>
                  </td>
                  <td className="px-4 py-3">{r.location}</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">{r.budget ? formatCurrency(r.budget) : "Flexible"}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_COLORS[r.status] || "bg-muted text-muted-foreground"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/event-requests/${r.id}`}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold hover:bg-muted transition"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
