import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { EventRequest, Notification, User } from "@/models";
import { eventRequestSchema } from "@/lib/validations";
import { created, handleApiError, ok } from "@/lib/api";
import { generateRequestId } from "@/lib/utils";
import crypto from "crypto";

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");

    try {
      await connectDB();
      const query = status ? { status } : {};
      const items = await EventRequest.find(query).sort({ createdAt: -1 }).limit(100).lean();
      return ok(items);
    } catch {
      return ok([]);
    }
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = eventRequestSchema.parse(body);
    const requestId = generateRequestId();

    try {
      await connectDB();
      const doc = await EventRequest.create({
        ...data,
        eventDate: new Date(data.eventDate),
        requestId,
        status: "NEW",
      });

      await Notification.create({
        type: "EVENT_REQUEST",
        title: "New event request",
        message: `${data.name} requested a ${data.eventType} in ${data.location}`,
        link: `/admin/event-requests/${doc._id}`,
        role: "ADMIN",
        meta: { requestId },
      });

      // Register / upsert user so they appear in the Users admin list
      try {
        const exists = await User.findOne({ email: data.email.toLowerCase() });
        if (!exists) {
          await User.create({
            name: data.name,
            email: data.email.toLowerCase(),
            phone: data.phone,
            passwordHash: crypto.randomBytes(32).toString("hex"),
            role: "CUSTOMER",
            isActive: true,
          });
        }
      } catch {
        // non-fatal — user upsert failure should not block the event request
      }

      return created({ requestId: doc.requestId, id: String(doc._id) });
    } catch (dbError) {
      // Demo fallback when MongoDB is unavailable
      console.warn("DB unavailable, returning demo success", dbError);
      return created({ requestId, id: `demo-${requestId}` }, "Request received (demo mode)");
    }
  } catch (error) {
    return handleApiError(error);
  }
}
