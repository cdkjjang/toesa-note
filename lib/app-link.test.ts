import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// next/link를 직접 쓰면 미리 불러오기가 다시 켜져 Vercel ISR 읽기 한도를 채운다(components/AppLink.tsx 참고).
const files = ["app", "components"].flatMap((dir) =>
  readdirSync(join(process.cwd(), dir), { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => join(dir, f)),
);

describe("사이트 안 링크", () => {
  it("next/link는 components/AppLink.tsx에서만 불러온다", () => {
    const direct = files
      .filter((f) => !f.endsWith("AppLink.tsx"))
      .filter((f) => /from ["']next\/link["']/.test(readFileSync(join(process.cwd(), f), "utf8")));
    expect(files.length).toBeGreaterThan(10);
    expect(direct).toEqual([]);
  });
});
