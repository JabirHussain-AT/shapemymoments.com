import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Lead, Notification } from "@/models";
import { created, handleApiError, ok } from "@/lib/api";

export async function GET() {
  try {
    await connectDB();
    const items = await Lead.find().sort({ createdAt: -1 }).limit(200).lean();
    return ok(items);
  } catch {
    return ok([]);
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { name, phone, email, location, eventType, message, source } = data;

    if (!phone) return handleApiError(new Error("Phone is required"));

    await connectDB();
    const lead = await Lead.create({
      name: name || "Quick Enquiry",
      phone,
      email: email || "",
      location: location || "",
      eventType: eventType || "",
      message: message || "",
      source: source || "other",
      status: "NEW",
    });

    await Notification.create({
      type: "LEAD",
      title: "New lead",
      message: `${name || "Someone"} enquired via ${source || "website"}${location ? ` — ${location}` : ""}`,
      link: `/admin/leads`,
      role: "ADMIN",
    });

    return created({ id: String(lead._id) });
  } catch (error) {
    return handleApiError(error);
  }
}
