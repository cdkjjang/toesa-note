import Link from "@/components/AppLink";

/**
 * "이 계산을 앱으로 받아 보시겠어요?" — 앱 수요 2주 검증용 (2026-12-20 ~ 2027-01-03).
 *
 * 무엇을 재나: 이 상자의 링크를 누르면 `/app-interest/<계산기>`로 간다. 그 페이지의 조회수를
 * 계산기 페이지 조회수와 나눠 "계산하러 온 사람 중 몇 %가 앱을 원하나"를 본다.
 * 이메일·전화번호는 받지 않는다 — 개인정보를 모으지 않고 누른 횟수만 센다.
 *
 * 원본은 `E:\클로드\tools\scripts\app-interest\` 한 곳이다. 고칠 때는 원본을 고쳐 다시 복사한다.
 * ⚠️ 광고 자리(AdSlot) 바로 위아래에 두지 말 것 — 광고처럼 보이면 안 된다.
 * ⚠️ 검증이 끝나면 지운다. 결과는 `E:\workmate\docs\결정기록.md`에 적는다.
 */
export default function AppInterest({ from, what }: { from: string; what: string }) {
  return (
    <aside
      aria-label="앱 출시 의견"
      className="mt-6 rounded-2xl border border-dashed border-border-soft p-4 text-[15px] leading-relaxed print:hidden"
    >
      <p className="font-bold">{what} 날짜, 앱이 미리 알려 주면 쓰시겠어요?</p>
      <p className="mt-1 text-sm text-muted">
        날짜를 놓치면 손해 보는 일을 미리 알려 주는 앱을 만들지 검토하고 있습니다. 누른 횟수만 세고
        이름·연락처는 받지 않습니다.
      </p>
      <p className="mt-3">
        <Link
          href={`/app-interest/${from}`}
          rel="nofollow"
          prefetch={false}
          className="inline-block rounded-xl border border-accent px-4 py-2.5 text-sm font-bold text-accent-strong transition-colors hover:bg-accent hover:text-on-accent"
        >
          네, 있으면 쓰겠습니다
        </Link>
      </p>
    </aside>
  );
}
