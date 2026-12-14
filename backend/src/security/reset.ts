import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../db.js";

const RESET_MINUTES = 30;
const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

// Crée un jeton à usage unique ; les anciens jetons non utilisés du compte sont supprimés.
export async function createResetToken(userId: number) {
  const token = randomBytes(32).toString("base64url"); // 256 bits d'entropie
  await prisma.$transaction([
    prisma.passwordReset.deleteMany({ where: { userId, usedAt: null } }),
    prisma.passwordReset.create({
      data: { tokenHash: sha256(token), userId, expiresAt: new Date(Date.now() + RESET_MINUTES * 60_000) },
    }),
  ]);
  return token;
}

export async function findValidReset(token: string) {
  const reset = await prisma.passwordReset.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: { select: { actif: true } } },
  });
  if (!reset || reset.usedAt || reset.expiresAt < new Date() || !reset.user.actif) return null;
  return reset;
}

// Change le mot de passe et « brûle » le jeton dans une seule transaction.
// Toutes les sessions ouvertes du compte sont fermées et le verrouillage est levé.
// Renvoie l'id de l'utilisateur, ou null si le jeton n'est pas (ou plus) valide.
export async function consumeResetToken(token: string, passwordHash: string): Promise<number | null> {
  const reset = await findValidReset(token);
  if (!reset) return null;

  return prisma.$transaction(async (tx) => {
    // updateMany conditionnel : deux requêtes simultanées ne peuvent pas utiliser le même jeton.
    const { count } = await tx.passwordReset.updateMany({
      where: { id: reset.id, usedAt: null },
      data: { usedAt: new Date() },
    });
    if (count !== 1) return null;
    await tx.user.update({
      where: { id: reset.userId },
      data: { passwordHash, failedLogins: 0, lockedUntil: null },
    });
    await tx.session.deleteMany({ where: { userId: reset.userId } });
    return reset.userId;
  });
}
