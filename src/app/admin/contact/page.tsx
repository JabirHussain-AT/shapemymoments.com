import { AdminShell } from "@/components/admin/admin-shell";
import { AdminContactClient } from "@/components/admin/admin-contact-client";
import { getLiveContactLeadsFromDb } from "@/lib/data";

export const metadata = {
  title: "Contact Leads | Admin",
  robots: { index: false },
};

export default async function AdminContactPage() {
  const leads = await getLiveContactLeadsFromDb();

  return (
    <AdminShell title="Contact Leads">
      <AdminContactClient leads={leads} />
    </AdminShell>
  );
}
