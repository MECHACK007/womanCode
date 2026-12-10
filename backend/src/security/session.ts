import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../db.js";

export const SESSION_COOKIE = "wc_session";
const SESSION_HOURS = 8;

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

export async function createSession(userId: number, ip?: string, userAgent?: string) {
  const token = randomBytes(32).toString("base64url"); // 256 bits d'entropie
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 3600 * 1000);
  await prisma.session.create({
    data: {
      tokenHash: sha256(token),
      userId,
      expiresAt,
      ip: ip?.slice(0, 45),
      userAgent: userAgent?.slice(0, 255),
    },
  });
  return { token, expiresAt };
}

export async function findSessionUser(token: string | undefined) {
  if (!token || token.length > 128) return null;
  const session = await prisma.session.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: true },
  });
  if (!session || session.expiresAt < new Date() || !session.user.actif) return null;
  return session.user;
}

export async function destroySession(token: string | undefined) {
  if (!token) return;
  await prisma.session.deleteMany({ where: { tokenHash: sha256(token) } });
}
