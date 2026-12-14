import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import Fastify from "fastify";
import { config } from "./config.js";
import { adminRoutes } from "./routes/admin.js";
import { authRoutes } from "./routes/auth.js";
import { formRoutes } from "./routes/forms.js";
import { publicRoutes } from "./routes/public.js";

export async function buildApp() {
  const app = Fastify({
    logger: { level: config.isProd ? "info" : "debug", redact: ["req.headers.cookie", "req.headers.authorization"] },
    trustProxy: true, // derrière le proxy Hostinger : vraie IP du visiteur
    bodyLimit: 100 * 1024, // 100 Ko max : anti-abus (OWASP A04)
    disableRequestLogging: false,
  });

  // En-têtes de sécurité (OWASP A05).
  await app.register(helmet, {
    contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } },
    hsts: { maxAge: 63072000, includeSubDomains: true, preload: true },
  });

  // CORS : uniquement le site public, avec cookies (OWASP A05).
  await app.register(cors, {
    origin: [config.FRONTEND_ORIGIN],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  });

  await app.register(cookie, { secret: config.COOKIE_SECRET });

  // Limitation de débit globale : 120 requêtes / minute / IP (OWASP A04, A07).
  await app.register(rateLimit, { global: true, max: 120, timeWindow: "1 minute" });

  // Protection CSRF sur les écritures : l'origine doit être celle du site.
  app.addHook("preHandler", async (req, reply) => {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return;
    const origin = req.headers.origin;
    if (origin && origin !== config.FRONTEND_ORIGIN) return reply.code(403).send({ error: "Origine refusée" });
    if (!req.headers["content-type"]?.startsWith("application/json"))
      return reply.code(415).send({ error: "JSON requis" });
  });

  // Aucune fuite de détails d'erreur au client (OWASP A05, A09).
  app.setErrorHandler((error: { statusCode?: number; message: string }, req, reply) => {
    req.log.error(error);
    const status = error.statusCode && error.statusCode < 500 ? error.statusCode : 500;
    reply.code(status).send({ error: status === 500 ? "Erreur serveur" : error.message });
  });
  app.setNotFoundHandler((_req, reply) => reply.code(404).send({ error: "Introuvable" }));

  app.get("/health", async () => ({ status: "ok" }));
  await app.register(publicRoutes, { prefix: "/api/public" });
  await app.register(formRoutes, { prefix: "/api/public" });
  await app.register(authRoutes, { prefix: "/api/auth" });
  await app.register(adminRoutes, { prefix: "/api/admin" });

  return app;
}
