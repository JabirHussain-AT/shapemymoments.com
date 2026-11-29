import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { connectDB } from "@/lib/mongodb";
import { EventRequest } from "@/models";
import { formatCurrency } from "@/lib/utils";
import { EventRequestStatusClient } from "@/components/admin/event-request-status-client";

export const metadata = { title: "Event Request Detail", robots: { index: false } };

async function getRequest(id: string) {
  try {
    await connectDB();
    const doc = await EventRequest.findById(id).lean();
    return doc;
  } catch {
    return null;
  }
}

export default async function EventRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const req = await getRequest(id);
  if (!req) notFound();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const r = req as any;

  const rows: [string, string][] = [
    ["Request ID", r.requestId || id],
    ["Name", r.name],
    ["Email", r.email],
    ["Phone", r.phone],
    ["WhatsApp", r.whatsapp || r.phone],
    ["Preferred Contact", r.preferredContact],
    ["Event Type", r.eventType],
    ["Event Date", r.eventDate ? String(r.eventDate).split("T")[0] : "—"],
    ["Location", r.location],
    ["Expected Guests", r.expectedGuests],
    ["Duration", r.duration],
    ["Budget", r.budget ? formatCurrency(Number(r.budget)) : "Flexible / Custom Quote"],
    ["Services", Array.isArray(r.services) ? r.services.join(", ") : r.services || "—"],
    ["Theme", r.theme || "—"],
    ["Submitted", r.createdAt ? new Date(r.createdAt).toLocaleString("en-IN") : "—"],
  ];

  return (
    <AdminShell title="Event Request Detail">
      <div className="mb-4">
        <Link href="/admin/event-requests" className="text-xs font-bold text-primary hover:underline">
          &larr; Back to all requests
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        {/* Main details */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <h2 className="text-base font-bold border-b border-border pb-2">Request Details</h2>
            <dl className="space-y-2.5">
              {rows.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[160px_1fr] gap-2 text-sm">
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</dt>
                  <dd className="font-medium break-words">{value || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>

          {r.vision && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-base font-bold mb-2">Vision / Notes</h2>
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">{r.vision}</p>
            </div>
          )}
        </div>

        {/* Sidebar: status + quick actions */}
        <div className="space-y-4">
          <EventRequestStatusClient id={id} currentStatus={r.status || "NEW"} />

          <div className="rounded-2xl border border-border bg-card p-4 space-y-2 text-xs">
            <p className="font-bold text-muted-foreground uppercase tracking-wide">Quick Actions</p>
            <a
              href={`https://wa.me/${String(r.whatsapp || r.phone || "").replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(r.name || "")}%2C%20this%20is%20ShapeMyMoment%20regarding%20your%20${encodeURIComponent(r.eventType || "event")}%20request.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-700 transition"
            >
              Reply on WhatsApp
            </a>
            <a
              href={`mailto:${r.email}?subject=Your ${r.eventType} Request — ShapeMyMoment`}
              className="block w-full text-center rounded-xl border border-border bg-background px-4 py-2 font-bold hover:bg-muted transition"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
