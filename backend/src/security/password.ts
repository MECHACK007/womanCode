import argon2 from "argon2";

// Argon2id avec paramètres OWASP (mémoire 19 Mio minimum, 2 itérations, parallélisme 1).
const options: argon2.Options = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

export const hashPassword = (plain: string) => argon2.hash(plain, options);

export async function verifyPassword(hash: string, plain: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, plain);
  } catch {
    return false;
  }
}

// Vrai hash calculé une fois, utilisé pour égaliser le temps de réponse quand
// l'e-mail n'existe pas (évite de révéler quels comptes existent, OWASP A07).
let dummyHash: Promise<string> | undefined;
export const getDummyHash = () => (dummyHash ??= hashPassword("dummy-password-not-a-real-account"));
