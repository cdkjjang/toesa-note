import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { SITE_NAME } from "@/lib/site";

// 앱 수요 2주 검증용 도착 페이지 (2026-12-20 ~ 2027-01-03). 이 페이지의 조회수가 곧 "앱을 원한다"는 응답 수다.
// 원본은 `E:\클로드\tools\scripts\app-interest\page.tsx` → 각 노트 `app/app-interest/[from]/page.tsx`. 검색에 나올 이유가 없어 색인하지 않고 사이트맵에도 넣지 않는다.
// 통계는 주소의 물음표 뒤를 세지 않으므로, 어느 계산기에서 왔는지를 경로에 둔다.
const FROM = ["inspection", "homeless-period", "eligibility", "health"];
export const dynamicParams = false;
export function generateStaticParams() {
  return FROM.map((from) => ({ from }));
}

export const metadata: Metadata = {
  title: "의견 고맙습니다",
  description: `${SITE_NAME} 앱 출시 의견을 받았습니다.`,
  robots: { index: false, follow: false },
};

export default function AppInterestPage() {
  return (
    <div className="space-y-5 text-[15px] leading-relaxed">
      <h1 className="text-2xl font-extrabold">의견 고맙습니다</h1>
      <p>
        방금 누르신 것으로 &lsquo;앱이 있으면 쓰겠다&rsquo;는 의견이 한 번 기록됐습니다. 이름·연락처·입력하신
        날짜는 어디에도 저장되지 않았습니다.
      </p>
      <p className="text-muted">
        이런 의견이 충분히 모이면 날짜를 놓치지 않게 미리 알려 주는 앱을 만듭니다. 만들게 되면 이 사이트
        첫 화면에 알리겠습니다. 그때까지 계산기는 지금처럼 무료로 쓰실 수 있습니다.
      </p>
      <p>
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          {SITE_NAME} 첫 화면으로 →
        </Link>
      </p>
    </div>
  );
}
