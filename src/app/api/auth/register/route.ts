import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["FARMER", "BUYER"]),
  phone: z.string().optional(),
  location: z.string().optional()
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { email, password, ...rest } = parsed.data;
  const existing = await db.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    return NextResponse.json({ error: "Email already exists" }, { status: 409 });
  }

  const user = await db.user.create({
    data: {
      ...rest,
      email: email.toLowerCase(),
      passwordHash: await bcrypt.hash(password, 12)
    },
    select: { id: true, name: true, email: true, role: true, location: true }
  });

  return NextResponse.json({ success: true, user }, { status: 201 });
}
