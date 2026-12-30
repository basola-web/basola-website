import type { APIRoute } from "astro";
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    "/",
    "/en/",
    "/es/", "/fr/", "/fr/lab/", "/fr/news/", "/fr/mentions-legales/", "/fr/confidentialite/",
    "/lab/",
    "/en/lab/",
    "/es/lab/",
    "/news/",
    "/en/news/",
    "/es/news/",
    "/de/datenschutz/",
    "/de/impressum/",
    "/en/imprint/",
    "/en/privacy-policy/",
    "/es/aviso-legal/",
    "/es/politica-de-privacidad/",
  ];
  return new Response(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map(
          (p) =>
            "<url><loc>" +
            new URL(p, site).href.replaceAll("&", "&amp;") +
            "</loc></url>",
        )
        .join("\n") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};