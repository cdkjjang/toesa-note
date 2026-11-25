// 구글에 색인을 맡기는 가이드 — 나머지 가이드는 구글에만 noindex를 건다.
//
// 2026-10-22. 이 사이트는 구글 8월·9월 스팸 업데이트(8/18~21, 9/24~10/7)로 사이트 전체가
// 순위에서 눌려 있다(워크스페이스 CLAUDE.md 8장). 8/22 이후 두 달 동안 19개 사이트 합계
// 노출 67회·클릭 0회. 판정 대상은 51일에 수백 편을 만든 '대량 생성 콘텐츠'의 규모다.
// 그래서 구글이 실제로 노출해 준 적이 있는 글만 남기고, 나머지는 구글 색인에서 뺀다.
//
// - `<meta name="googlebot" content="noindex, follow">`만 붙는다. 네이버(Yeti)·빙은 그대로
//   색인하고, 화면·사이트맵·내부 링크도 그대로다. 실제 유입이 나는 곳은 네이버다.
// - 목록은 서치콘솔 실적(2026-07-16 ~ 10-19, 페이지별)에서 노출이 1회 이상이었던 글이다.
//   통합으로 사라진 주소가 노출을 받았던 경우는 그 내용을 흡수한 글을 넣었다.
// - 2026-11-19 사용자 결정(LBJ-REQ-7): **월 8편까지, 노트당 0~1편씩** 순차 해제한다. 아래 게이트 4개를
//   모두 통과한 글만 넣는다. 한꺼번에 열지 말 것 — 짧은 기간에 수백 편을 만든 속도가 스팸 신호였다.
//   ① 본문 2,000자 이상(공백 제외, 표 포함) + 표 1개 이상  ② 근거가 조문·고시명으로 특정됨(제○조)
//   ③ 제목 38자 이내 + 숫자 또는 질문 포함  ④ `updated`가 90일 안
//   넣은 뒤 2주간 서치콘솔에서 그 주소의 색인·노출을 확인하고 다음 달 분량을 정한다.
//   색인 후 4주간 노출 0이면 그 slug만 다시 뺀다(git 이력으로 되돌린다).
//   기록: E:\클로드\검색개선-기록.md
export const GOOGLE_INDEXED_GUIDES: ReadonlySet<string> = new Set([
  // 2026-11 게이트 통과분(2026-11-25 표 추가 후 4개 모두 통과) — 2주 뒤(12-09) 서치콘솔에서 색인 확인
  "after-quitting-checklist",
]);

/** 가이드 상세의 robots 메타. 루트 layout의 max-image-preview를 함께 유지한다. */
export function guideRobots(slug: string) {
  return GOOGLE_INDEXED_GUIDES.has(slug)
    ? { "max-image-preview": "large" as const }
    : { "max-image-preview": "large" as const, googleBot: { index: false, follow: true } };
}
