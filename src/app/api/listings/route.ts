import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const listingSchema = z.object({
  farmerId: z.string().uuid(),
  cropName: z.string().min(2),
  category: z.string().min(2),
  description: z.string().optional(),
  quantity: z.number().int().positive(),
  unit: z.string().min(1),
  price: z.number().positive(),
  location: z.string().min(2)
});

export async function GET() {
  const listings = await db.listing.findMany({
    where: { status: "AVAILABLE" },
    include: {
      crop: true,
      farmer: { select: { id: true, name: true, location: true } }
    },
    orderBy: { createdAt: "desc" },
    take: 50
  });

  return NextResponse.json({ data: listings });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = listingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { cropName, category, description, ...listingInput } = parsed.data;

  const crop = await db.cropCatalog.upsert({
    where: { name_category: { name: cropName, category } },
    update: { description: description ?? undefined },
    create: { name: cropName, category, description }
  });

  const listing = await db.listing.create({
    data: {
      ...listingInput,
      cropCatalogId: crop.id
    }
  });

  await db.auditLog.create({
    data: {
      userId: listing.farmerId,
      action: "LISTING_CREATED",
      entityType: "Listing",
      entityId: listing.id,
      meta: { price: Number(listing.price), quantity: listing.quantity }
    }
  });

  return NextResponse.json({ success: true, data: listing }, { status: 201 });
}
