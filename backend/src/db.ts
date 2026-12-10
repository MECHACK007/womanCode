import { PrismaClient } from "@prisma/client";

// Prisma utilise des requêtes paramétrées : pas d'injection SQL (OWASP A03).
// Ne jamais utiliser $queryRawUnsafe / $executeRawUnsafe avec des données utilisateur.
export const prisma = new PrismaClient({
  log: ["error"],
});
