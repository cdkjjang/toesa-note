import { SITE_URL } from "@/lib/site";

/**
 * 보안 문제 신고 창구 (RFC 9116, 2026-12-15).
 * 연락처는 이미 공개된 문의 페이지 주소다 — 새로 드러내는 값이 없다.
 * Expires는 필수 항목이라 빌드한 날부터 1년으로 둔다(배포할 때마다 새로 계산된다).
 */
export const dynamic = "force-static";

export function GET() {
  const expires = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString();
  const lines = [
    `Contact: ${SITE_URL}/contact`,
    `Expires: ${expires}`,
    "Preferred-Languages: ko, en",
    `Canonical: ${SITE_URL}/.well-known/security.txt`,
    `Policy: ${SITE_URL}/privacy`,
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
