"use client";

// 폰반장 소개 카드 — 허브와 노트 19곳 공통 (2026-12-06 사용자 요청으로 허브 홈 → 전 사이트·전 페이지로 확대).
// 생활반장이 만든 다른 서비스(휴대폰 역경매, www.ponbid.com)를 처음 온 방문자에게 한 번 알린다.
// 원본은 E:\클로드\tools\scripts\PonbidCard.tsx — 20곳이 같은 파일이다. 고칠 때는 원본을 고쳐 다시 복사할 것.
//
// ⚠️ 화면을 덮는 팝업으로 바꾸지 말 것. 검색에서 들어와 바로 닫고 나가는 비율이 오르면
//    노출이 깎이고, 구글은 본문을 가리는 전면 팝업을 순위에서 깎는다(워크스페이스 CLAUDE.md 9장).
//    - 아래쪽 작은 카드(모바일 화면 1/4 이하), 큰 닫기 버튼, 본문 스크롤·클릭을 막지 않는다
//    - 첫 화면이 그려진 뒤 몇 초 또는 조금 스크롤한 뒤에 나온다
//    - 한 번 보여 주면 30일 동안 다시 띄우지 않는다. 쿠키를 .lifebanjang.com 전체에 두므로
//      노트를 옮겨 다녀도 한 사람에게 30일에 한 번이다(개인정보처리방침에 고지)
// ⚠️ "최저가"처럼 확인할 수 없는 단정을 쓰지 말 것. 폰반장 쪽 금칙어와 같다.
// 쿠키를 못 쓰는 브라우저에서는 띄우지 않는다 — 매번 뜨는 것보다 낫다.

import { useEffect, useState } from "react";

const COOKIE = "lb_ponbid";
const HIDE_DAYS = 30;
const SHOW_AFTER_MS = 3000;
const SHOW_AFTER_SCROLL_PX = 300;

function cookieDomain(): string {
  const h = window.location.hostname;
  return h === "lifebanjang.com" || h.endsWith(".lifebanjang.com") ? "; Domain=.lifebanjang.com" : "";
}

function seenRecently(): boolean {
  if (!navigator.cookieEnabled) return true;
  return document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE}=`));
}

function remember() {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=1; Max-Age=${HIDE_DAYS * 86_400}; Path=/; SameSite=Lax${cookieDomain()}${secure}`;
}

function links() {
  const h = window.location.hostname;
  const site = h.endsWith(".lifebanjang.com") ? h.split(".")[0] : "hub";
  const utm = `utm_source=lifebanjang&utm_medium=${site === "hub" ? "hub" : "note"}&utm_campaign=intro_card&utm_content=${site}`;
  return { web: `https://www.ponbid.com/?${utm}`, app: `https://www.ponbid.com/app?${utm}` };
}

export default function PonbidCard() {
  const [href, setHref] = useState<{ web: string; app: string } | null>(null);

  useEffect(() => {
    if (seenRecently()) return;

    const show = () => {
      cleanup();
      remember(); // 보여 준 순간 30일을 센다 — 닫지 않고 떠나도 다른 노트에서 또 뜨지 않게
      setHref(links());
    };
    const onScroll = () => {
      if (window.scrollY > SHOW_AFTER_SCROLL_PX) show();
    };
    const timer = window.setTimeout(show, SHOW_AFTER_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, []);

  if (!href) return null;

  return (
    <aside
      aria-label="생활반장이 만든 서비스 소개"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-2xl border border-border-soft bg-card p-3.5 pr-12 shadow-lg sm:p-4 sm:pr-14 sm:bottom-5"
    >
      <button
        type="button"
        onClick={() => setHref(null)}
        aria-label="소개 닫기"
        className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-xl text-muted transition-colors hover:bg-background hover:text-foreground"
      >
        ×
      </button>
      <p className="text-xs font-bold text-accent-strong">생활반장이 만든 서비스 · 폰반장</p>
      <p className="mt-1 text-[15px] font-extrabold leading-snug">
        휴대폰 바꿀 때, 매장 돌지 말고 조건만 올리세요
      </p>
      <p className="mt-1 text-[13px] leading-snug text-muted sm:text-sm sm:leading-relaxed">
        여러 매장이 입찰하고, 실제로 내는 총액으로 비교해 고릅니다. 전화번호는 받지 않아요.
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={href.web}
          className="rounded-lg bg-accent px-3 py-1.5 text-sm sm:px-3.5 sm:py-2 font-bold text-on-accent transition-colors hover:bg-accent-strong"
        >
          폰반장 둘러보기
        </a>
        <a
          href={href.app}
          className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          아이폰 · 안드로이드 앱
        </a>
      </div>
    </aside>
  );
}
