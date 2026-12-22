import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import { GET } from "../app/sitemap-google.xml/route";
import { GOOGLE_INDEXED_GUIDES } from "./google-index";
import { SITE_URL } from "./site";

const isGuide = (url: string) => url.startsWith(`${SITE_URL}/guide/`);

describe("구글용 사이트맵", () => {
  it("구글 색인을 허용한 가이드만 담고, 나머지 페이지는 빠짐없이 담는다", async () => {
    const xml = await (await GET()).text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const all = (await sitemap()).map((e) => e.url);
    expect(urls.filter(isGuide).sort()).toEqual(
      [...GOOGLE_INDEXED_GUIDES].map((s) => `${SITE_URL}/guide/${s}`).sort(),
    );
    expect(urls.filter((u) => !isGuide(u))).toEqual(all.filter((u) => !isGuide(u)));
  });
});

// 2026-12-22 전에는 계산기를 고쳐도 사이트맵 날짜가 8월 23일에 머물러 구글에 '바뀐 것 없음'으로 나갔다.
describe("사이트맵 수정일", () => {
  it("화면에 적힌 수정일(CalcNotes updated)보다 오래되지 않았다", async () => {
    for (const { url, lastModified } of await sitemap()) {
      const file = `app${url.slice(SITE_URL.length)}/page.tsx`;
      const shown = existsSync(file) && readFileSync(file, "utf8").match(/updated="([\d-]+)"/)?.[1];
      if (!shown) continue;
      const listed = new Date(lastModified!).toISOString().slice(0, 10);
      expect(listed >= shown, `${url}: 사이트맵 ${listed} < 화면 ${shown}`).toBe(true);
    }
  });
});
