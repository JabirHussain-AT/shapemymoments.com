"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Image from "next/image";
import { Upload, X, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import type { DemoCreative } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { DISTRICTS } from "@/lib/locations";

function getCategoryBadge(category: string) {
  const c = (category || "").toLowerCase();
  if (c.includes("henna") || c.includes("mehendi")) {
    return <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 gap-1 font-bold">Henna Artist</Badge>;
  }
  if (c.includes("makeup") || c.includes("style") || c.includes("beauty")) {
    return <Badge className="bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30 gap-1 font-bold">Makeup Artist</Badge>;
  }
  if (c.includes("hamper") || c.includes("gift")) {
    return <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 gap-1 font-bold">Hamper Maker</Badge>;
  }
  if (c.includes("cake") || c.includes("baker") || c.includes("dessert")) {
    return <Badge className="bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-500/30 gap-1 font-bold">Cake Baker</Badge>;
  }
  return <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30 gap-1 font-bold">Photographer</Badge>;
}

async function uploadImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.error || "Upload failed");
  return json.data.url as string;
}

function ImageUploadField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  hint?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onChange(url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = "";
    }
  };

  return (
    <div>
      <Label className="font-bold">{label}</Label>
      {hint && <p className="text-[11px] text-muted-foreground mb-1">{hint}</p>}
      <div className="flex items-center gap-2 mt-1">
        {value ? (
          <div className="relative h-14 w-14 rounded-lg overflow-hidden border border-border shrink-0">
            <Image src={value} alt={label} fill className="object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute top-0.5 right-0.5 bg-black/70 text-white rounded-full p-0.5"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={uploading}
          className="flex items-center gap-1.5 rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted transition disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "Uploading…" : value ? "Change" : "Upload"}
        </button>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handle} />
      </div>
    </div>
  );
}

function PortfolioUploadField({
  portfolio,
  onChange,
}: {
  portfolio: DemoCreative["portfolio"];
  onChange: (p: DemoCreative["portfolio"]) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const items = portfolio || [];

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(files.slice(0, 10 - items.length).map(uploadImage));
      onChange([...items, ...urls.map((url) => ({ url }))]);
      toast.success(`${urls.length} photo${urls.length > 1 ? "s" : ""} uploaded`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = "";
    }
  };

  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div>
      <Label className="font-bold">Portfolio / Showcase Photos</Label>
      <p className="text-[11px] text-muted-foreground mb-1">Up to 10 photos shown as a slideshow on their profile</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {items.map((item, i) => {
          const url = item.url || item.image || "";
          return url ? (
            <div key={i} className="relative h-16 w-16 rounded-lg overflow-hidden border border-border">
              <Image src={url} alt={`Portfolio ${i + 1}`} fill className="object-cover" />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute top-0.5 right-0.5 bg-black/70 text-white rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : null;
        })}
        {items.length < 10 && (
          <button
            type="button"
            onClick={() => ref.current?.click()}
            disabled={uploading}
            className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 text-muted-foreground hover:bg-muted transition disabled:opacity-50"
          >
            {uploading ? <span className="text-[10px]">…</span> : <Plus className="h-5 w-5" />}
          </button>
        )}
      </div>
      <input ref={ref} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
    </div>
  );
}

const BLANK_PARTNER: Omit<DemoCreative, "id"> = {
  name: "",
  phone: "",
  category: "Photographers",
  location: "",
  bio: "",
  yearsOfExperience: 0,
  startingPrice: 0,
  hourlyRate: 0,
  subscriptionPlan: "FREE",
  status: "APPROVED",
  featured: false,
  rating: 0,
  reviewCount: 0,
  slug: "",
  profilePhoto: "",
  coverImage: "",
  portfolio: [],
  specializations: [],
  eventTypes: [],
  serviceLocations: [],
  verified: false,
};

export function AdminPhotographersClient({ creatives: initial }: { creatives: DemoCreative[] }) {
  const router = useRouter();
  const [creatives, setCreatives] = useState(initial);
  const [editingCreative, setEditingCreative] = useState<DemoCreative | null>(null);
  const [creating, setCreating] = useState(false);
  const [newPartner, setNewPartner] = useState<Omit<DemoCreative, "id">>(BLANK_PARTNER);
  const [loading, setLoading] = useState(false);

  const handleToggleFeature = async (p: DemoCreative) => {
    try {
      const res = await fetch(`/api/photographers/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !p.featured }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      toast.success(p.featured ? "Unfeatured partner" : "Featured partner!");
      router.refresh();
      setCreatives(prev => prev.map(item => item.id === p.id ? { ...item, featured: !p.featured } : item));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update");
    }
  };

  const handleToggleStatus = async (p: DemoCreative) => {
    const newStatus = p.status === "APPROVED" ? "SUSPENDED" : "APPROVED";
    try {
      const res = await fetch(`/api/photographers/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      toast.success(`Partner status updated to ${newStatus}`);
      router.refresh();
      setCreatives(prev => prev.map(item => item.id === p.id ? { ...item, status: newStatus } : item));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCreative) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/photographers/${editingCreative.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editingCreative.name,
          phone: editingCreative.phone,
          category: editingCreative.category,
          location: editingCreative.location,
          bio: editingCreative.bio,
          yearsOfExperience: Number(editingCreative.yearsOfExperience || 0),
          startingPrice: Number(editingCreative.startingPrice || 0),
          hourlyRate: Number(editingCreative.hourlyRate || 0),
          subscriptionPlan: editingCreative.subscriptionPlan,
          status: editingCreative.status,
          featured: editingCreative.featured,
          profilePhoto: editingCreative.profilePhoto,
          coverImage: editingCreative.coverImage,
          portfolio: editingCreative.portfolio,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || "Failed to update profile");
      toast.success("Partner updated successfully!");
      setCreatives(prev => prev.map(item => item.id === editingCreative.id ? { ...editingCreative } : item));
      setEditingCreative(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update partner profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartner.name || !newPartner.location) {
      toast.error("Name and location are required");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/photographers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPartner),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || "Failed to create partner");
      toast.success("Partner profile created!");
      setCreating(false);
      setNewPartner(BLANK_PARTNER);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create partner");
    } finally {
      setLoading(false);
    }
  };

  const PartnerFormFields = ({
    data,
    set,
  }: {
    data: Omit<DemoCreative, "id"> | DemoCreative;
    set: (v: Omit<DemoCreative, "id"> | DemoCreative) => void;
  }) => (
    <div className="space-y-4 text-xs">
      {/* Images row */}
      <div className="grid grid-cols-2 gap-3">
        <ImageUploadField
          label="Profile Photo *"
          hint="Square or portrait, shown as avatar"
          value={data.profilePhoto || ""}
          onChange={(url) => set({ ...data, profilePhoto: url })}
        />
        <ImageUploadField
          label="Cover / Banner Image"
          hint="Wide landscape image for profile header"
          value={data.coverImage || ""}
          onChange={(url) => set({ ...data, coverImage: url })}
        />
      </div>

      <PortfolioUploadField
        portfolio={data.portfolio}
        onChange={(p) => set({ ...data, portfolio: p })}
      />

      <div>
        <Label className="font-bold">Partner / Business Name *</Label>
        <Input
          className="text-xs mt-1"
          placeholder="e.g. Riya Photography Studio"
          value={data.name}
          onChange={(e) => set({ ...data, name: e.target.value })}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="font-bold">Contact Phone</Label>
          <Input
            className="text-xs mt-1 font-mono"
            placeholder="+91 9876543210"
            value={data.phone || ""}
            onChange={(e) => set({ ...data, phone: e.target.value })}
          />
        </div>
        <div>
          <Label className="font-bold">Category *</Label>
          <select
            className="w-full h-10 rounded-xl border border-border bg-background px-3 text-xs font-semibold mt-1"
            value={data.category}
            onChange={(e) => set({ ...data, category: e.target.value })}
          >
            <option value="Photographers">Photographers</option>
            <option value="Henna Artists">Henna Artists</option>
            <option value="Makeup Artists">Makeup Artists</option>
            <option value="Hamper Makers">Hamper Makers</option>
            <option value="Cake Bakers">Cake Bakers</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="font-bold">District *</Label>
          <select
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
            value={data.location}
            onChange={(e) => set({ ...data, location: e.target.value })}
            required
          >
            <option value="">Select district…</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <Label className="font-bold">City / Area (optional)</Label>
          <Input
            className="text-xs mt-1"
            placeholder="e.g. Kalpetta, Vythiri"
            value={data.city || ""}
            onChange={(e) => set({ ...data, city: e.target.value })}
          />
        </div>
      </div>

      <div>
        <Label className="font-bold">Office / Studio Address (optional)</Label>
        <Input
          className="text-xs mt-1"
          placeholder="e.g. 2nd Floor, Main Bazaar, Kalpetta"
          value={data.address || ""}
          onChange={(e) => set({ ...data, address: e.target.value })}
        />
      </div>

      <div>
        <Label className="font-bold">Bio &amp; Description</Label>
        <Textarea
          rows={3}
          className="text-xs mt-1"
          placeholder="Describe the partner's style, specialties and background..."
          value={data.bio}
          onChange={(e) => set({ ...data, bio: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="font-bold">Starting Full Day Rate (₹)</Label>
          <Input
            type="number"
            min={0}
            className="text-xs mt-1"
            value={data.startingPrice}
            onChange={(e) => set({ ...data, startingPrice: Number(e.target.value) })}
          />
        </div>
        <div>
          <Label className="font-bold">Hourly Rate (₹)</Label>
          <Input
            type="number"
            min={0}
            className="text-xs mt-1"
            value={data.hourlyRate}
            onChange={(e) => set({ ...data, hourlyRate: Number(e.target.value) })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="font-bold">Years of Experience</Label>
          <Input
            type="number"
            min={0}
            className="text-xs mt-1"
            value={data.yearsOfExperience}
            onChange={(e) => set({ ...data, yearsOfExperience: Number(e.target.value) })}
          />
        </div>
        <div>
          <Label className="font-bold">Subscription Plan</Label>
          <select
            className="w-full h-10 rounded-xl border border-border bg-background px-3 text-xs font-semibold mt-1"
            value={data.subscriptionPlan}
            onChange={(e) => set({ ...data, subscriptionPlan: e.target.value })}
          >
            <option value="FREE">FREE</option>
            <option value="PRO">PRO</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>
        </div>
      </div>

      <div>
        <Label className="font-bold">Approval Status</Label>
        <select
          className="w-full h-10 rounded-xl border border-border bg-background px-3 text-xs font-semibold mt-1"
          value={data.status}
          onChange={(e) => set({ ...data, status: e.target.value })}
        >
          <option value="APPROVED">APPROVED</option>
          <option value="PENDING">PENDING</option>
          <option value="SUSPENDED">SUSPENDED</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured-check"
          checked={data.featured}
          onChange={(e) => set({ ...data, featured: e.target.checked })}
          className="rounded border-border h-4 w-4"
        />
        <Label htmlFor="featured-check" className="font-bold cursor-pointer">
          Feature on Homepage Showcase
        </Label>
      </div>
    </div>
  );

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button size="sm" onClick={() => { setCreating(true); setNewPartner(BLANK_PARTNER); }}>
          + Add New Partner
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        {creatives.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No creative partners found. Partner registrations and profiles will appear here once onboarded.
          </div>
        ) : (
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-bold">Creative Partner</th>
                <th className="px-4 py-3 font-bold">Category</th>
                <th className="px-4 py-3 font-bold">Location</th>
                <th className="px-4 py-3 font-bold">Contact Phone</th>
                <th className="px-4 py-3 font-bold">Rates</th>
                <th className="px-4 py-3 font-bold">Plan &amp; Status</th>
                <th className="px-4 py-3 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {creatives.map((p) => (
                <tr key={p.id} className="border-b border-border hover:bg-muted/20 transition">
                  <td className="px-4 py-4">
                    <p className="font-extrabold text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground font-medium">
                      {p.yearsOfExperience || 0} yrs exp
                    </p>
                  </td>
                  <td className="px-4 py-4">{getCategoryBadge(p.category)}</td>
                  <td className="px-4 py-4 font-medium">{p.location || "—"}</td>
                  <td className="px-4 py-4 font-mono text-xs text-foreground font-bold">
                    {p.phone ? p.phone : <span className="text-muted-foreground font-normal">Not provided</span>}
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold">
                    <p className="text-emerald-600 font-extrabold">Full Day: {p.startingPrice ? formatCurrency(p.startingPrice) : "Not set"}</p>
                    <p className="text-muted-foreground text-[11px]">Hourly: {p.hourlyRate ? formatCurrency(p.hourlyRate) : "Not set"}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="font-bold">{p.subscriptionPlan || "FREE"}</Badge>
                      <Badge variant={p.status === "APPROVED" ? "success" : "warning"} className="font-bold">{p.status}</Badge>
                      {p.featured && <Badge variant="gold" className="font-bold">Featured</Badge>}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      <Button size="sm" variant="outline" className="h-7 text-xs font-semibold" onClick={() => setEditingCreative({ ...p })}>
                        Edit
                      </Button>
                      <Button size="sm" variant="secondary" className="h-7 text-xs font-semibold" onClick={() => handleToggleFeature(p)}>
                        {p.featured ? "Unfeature" : "Feature"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`h-7 text-xs font-semibold ${p.status === "APPROVED" ? "text-rose-500 hover:text-rose-600" : "text-emerald-600"}`}
                        onClick={() => handleToggleStatus(p)}
                      >
                        {p.status === "APPROVED" ? "Suspend" : "Approve"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Create New Partner Modal */}
      {creating && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">Add New Partner</h2>
              <button onClick={() => setCreating(false)} className="text-xs font-bold text-muted-foreground hover:text-foreground">
                ✕ Close
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <PartnerFormFields data={newPartner} set={(v) => setNewPartner(v as Omit<DemoCreative, "id">)} />
              <div className="flex justify-end gap-2 border-t border-border pt-3">
                <Button type="button" variant="outline" size="sm" onClick={() => setCreating(false)}>Cancel</Button>
                <Button type="submit" size="sm" disabled={loading}>{loading ? "Creating…" : "Create Partner"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Partner Modal */}
      {editingCreative && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">Edit: {editingCreative.name}</h2>
              <button onClick={() => setEditingCreative(null)} className="text-xs font-bold text-muted-foreground hover:text-foreground">
                ✕ Close
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <PartnerFormFields data={editingCreative} set={(v) => setEditingCreative(v as DemoCreative)} />
              <div className="flex justify-end gap-2 border-t border-border pt-3">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingCreative(null)}>Cancel</Button>
                <Button type="submit" size="sm" disabled={loading}>{loading ? "Saving…" : "Save Changes"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
