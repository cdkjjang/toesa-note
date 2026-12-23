import { describe, expect, it } from "vitest";
import { guides } from "./guides";

// lib/guides.ts가 related를 양방향으로 채우지만 한 글당 6개에서 자른다. 여러 글이 같은 글을 가리키면
// 잘려 나간 글은 어느 글에서도 링크되지 않고 목록 페이지로만 닿는다(2026-12-24 실측에서 발견).
// 실패하면: 그 글과 관련 있는 다른 글의 related에 slug를 직접 적는다(직접 적은 것은 잘리지 않는다).
describe("가이드 내부 링크", () => {
  it("모든 글이 다른 글의 related에서 한 번 이상 가리켜진다", () => {
    const linked = new Set(guides.flatMap((g) => g.related));
    expect(guides.map((g) => g.slug).filter((s) => !linked.has(s))).toEqual([]);
  });
});
