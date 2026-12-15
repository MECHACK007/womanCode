import { adminFetch, getAdminUser } from "@/lib/admin/api";

// Export CSV des abonnés : GET /<ADMIN_PATH>/newsletter-export.
// Les cellules commençant par = + - @ sont neutralisées (injection de formules Excel).
const cellule = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

export async function GET() {
  if (!(await getAdminUser())) return new Response("Introuvable", { status: 404 });
  const res = await adminFetch("/newsletter/export");
  if (!res.ok) return new Response("Export impossible", { status: 502 });
  const items = (await res.json()) as { email: string; createdAt: string }[];

  const lignes = [["email", "date_inscription"], ...items.map((a) => [a.email, a.createdAt.slice(0, 10)])];
  // BOM UTF-8 + « ; » : ouverture directe dans Excel en français.
  const csv = "\uFEFF" + lignes.map((l) => l.map(cellule).join(";")).join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="newsletter-womancode-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
