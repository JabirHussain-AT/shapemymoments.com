import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Photographer } from "@/models";
import { photographerFilterSchema } from "@/lib/validations";
import { created, handleApiError, ok } from "@/lib/api";

export async function GET(request: NextRequest) {
  try {
    const filters = photographerFilterSchema.parse(
      Object.fromEntries(request.nextUrl.searchParams.entries())
    );

    try {
      await connectDB();
      const query: Record<string, unknown> = { status: "APPROVED" };

      if (filters.q) {
        query.$or = [
          { name: { $regex: filters.q, $options: "i" } },
          { location: { $regex: filters.q, $options: "i" } },
          { specializations: { $regex: filters.q, $options: "i" } },
        ];
      }
      if (filters.location) {
        query.$or = [
          { location: { $regex: filters.location, $options: "i" } },
          { serviceLocations: { $regex: filters.location, $options: "i" } },
        ];
      }
      if (filters.eventType) query.eventTypes = filters.eventType;
      if (filters.minExperience)
        query.yearsOfExperience = { $gte: filters.minExperience };
      if (filters.maxPrice) query.startingPrice = { $lte: filters.maxPrice };
      if (filters.minRating) query.rating = { $gte: filters.minRating };
      if (filters.availability) query.availability = filters.availability;

      let sort: Record<string, 1 | -1> = { featured: -1, rating: -1 };
      if (filters.sort === "rating") sort = { rating: -1 };
      if (filters.sort === "experience") sort = { yearsOfExperience: -1 };
      if (filters.sort === "price-asc") sort = { startingPrice: 1 };
      if (filters.sort === "price-desc") sort = { startingPrice: -1 };
      if (filters.sort === "featured") sort = { featured: -1 };

      const skip = (filters.page - 1) * filters.limit;
      const [items, total] = await Promise.all([
        Photographer.find(query).sort(sort).skip(skip).limit(filters.limit).lean(),
        Photographer.countDocuments(query),
      ]);

      return ok({ items, total, page: filters.page, limit: filters.limit });
    } catch {
      return ok({
        items: [],
        total: 0,
        page: filters.page,
        limit: filters.limit,
      });
    }
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, category, location, bio, yearsOfExperience, startingPrice, hourlyRate, subscriptionPlan, status, featured } = body;

    if (!name || !location) {
      return ok({ success: false, error: "Name and location are required" });
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString(36);

    await connectDB();
    const doc = await Photographer.create({
      name,
      slug,
      phone: phone || "",
      category: category || "Photographers",
      location,
      bio: bio || "",
      yearsOfExperience: Number(yearsOfExperience) || 0,
      startingPrice: Number(startingPrice) || 0,
      hourlyRate: Number(hourlyRate) || 0,
      subscriptionPlan: subscriptionPlan || "FREE",
      status: status || "APPROVED",
      featured: Boolean(featured),
      profilePhoto: "",
      coverImage: "",
      experience: "",
      specializations: [],
      eventTypes: [],
      portfolio: [],
      languages: ["Malayalam"],
      serviceLocations: [location],
      availability: "available",
      packages: [],
      rating: 0,
      reviewCount: 0,
      socialLinks: {},
      verified: false,
      profileViews: 0,
      portfolioViews: 0,
    });

    return created({ id: String(doc._id), slug: doc.slug }, "Partner profile created");
  } catch (error) {
    return handleApiError(error);
  }
}
