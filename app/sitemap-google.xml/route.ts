// 구글 서치콘솔에 제출하는 사이트맵 (2026-12-22).
// 구글에 noindex를 건 가이드(lib/google-index.ts)를 뺀 목록이다. sitemap.xml은 전체 목록 그대로이고
// 네이버·빙이 쓴다. 이 파일은 구글에만 제출하고 robots.txt에는 적지 않는다.
// 서치콘솔 '페이지' 보고서를 이 사이트맵으로 거르면 '색인을 허용한 페이지 중 몇 개가 색인됐나'가 바로 나온다.
import sitemap from "../sitemap";
import { GOOGLE_INDEXED_GUIDES } from "@/lib/google-index";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const GUIDE_PREFIX = `${SITE_URL}/guide/`;

export async function GET() {
  const entries = (await sitemap()).filter(
    ({ url }) =>
      !url.startsWith(GUIDE_PREFIX) || GOOGLE_INDEXED_GUIDES.has(url.slice(GUIDE_PREFIX.length)),
  );
  const body = entries
    .map(({ url, lastModified }) => {
      const date = lastModified ? new Date(lastModified).toISOString().slice(0, 10) : "";
      return `<url><loc>${url}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`;
    })
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
}
