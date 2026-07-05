import { SignJWT, jwtVerify } from "jose";
import type { UserRole } from "@prisma/client";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "dev-secret");

export type AuthUser = {
  id: string;
  role: UserRole;
  email: string;
  name: string;
};

export async function signAccessToken(user: AuthUser) {
  return new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyAccessToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as AuthUser;
  } catch {
    return null;
  }
}
