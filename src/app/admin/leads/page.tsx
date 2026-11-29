import { AdminShell } from "@/components/admin/admin-shell";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models";

export const metadata = { title: "Leads", robots: { index: false } };
export const dynamic = "force-dynamic";
export const revalidate = 0;

const SOURCE_COLORS: Record<string, string> = {
  landing: "bg-violet-500/15 text-violet-700",
  "quick-enquiry": "bg-blue-500/15 text-blue-700",
  whatsapp: "bg-emerald-500/15 text-emerald-700",
  other: "bg-muted text-muted-foreground",
};

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-500/15 text-blue-700",
  CONTACTED: "bg-amber-500/15 text-amber-700",
  CONVERTED: "bg-emerald-500/15 text-emerald-700",
  CLOSED: "bg-rose-500/15 text-rose-700",
};

async function getLeads() {
  try {
    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 }).limit(200).lean();
    return leads.map((l) => ({
      id: String(l._id),
      name: l.name,
      phone: l.phone,
      email: l.email || "",
      location: l.location || "",
      eventType: l.eventType || "",
      message: l.message || "",
      source: l.source,
      status: l.status,
      createdAt: l.createdAt ? new Date(l.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) : "",
    }));
  } catch {
    return [];
  }
}

export default async function AdminLeadsPage() {
  const leads = await getLeads();

  return (
    <AdminShell title="Leads">
      <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="font-bold text-foreground">{leads.length}</span> total leads
        <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[11px] font-bold text-violet-700">
          {leads.filter((l) => l.source === "landing").length} landing
        </span>
        <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] font-bold text-blue-700">
          {leads.filter((l) => l.status === "NEW").length} new
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        {leads.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No leads yet. Landing popup and enquiry submissions will appear here.
          </div>
        ) : (
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Name / Phone</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-b border-border hover:bg-muted/20 transition">
                  <td className="px-4 py-3">
                    <p className="font-bold">{l.name}</p>
                    <a href={`tel:${l.phone}`} className="text-xs text-emerald-700 hover:underline">{l.phone}</a>
                    {l.email && <p className="text-[11px] text-muted-foreground">{l.email}</p>}
                  </td>
                  <td className="px-4 py-3 text-sm">{l.location || "—"}</td>
                  <td className="px-4 py-3 text-sm">{l.eventType || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${SOURCE_COLORS[l.source] || SOURCE_COLORS.other}`}>
                      {l.source}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_COLORS[l.status] || "bg-muted text-muted-foreground"}`}>
                      {l.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{l.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
