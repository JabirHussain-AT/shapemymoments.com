import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactMessage } from "@/models";
import { handleApiError, ok, fail } from "@/lib/api";

const VALID_STATUSES = ["NEW", "READ", "REPLIED", "ARCHIVED"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    if (!VALID_STATUSES.includes(status)) {
      return fail("Invalid status", 400);
    }

    await connectDB();
    const doc = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!doc) return fail("Contact message not found", 404);
    return ok(doc);
  } catch (error) {
    return handleApiError(error);
  }
}
