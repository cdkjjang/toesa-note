import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * 사이트 안 링크. next/link에서 '미리 불러오기'만 끈 것이다.
 *
 * 기본값이면 화면에 보이는 링크마다 다음 페이지를 미리 받아 온다. 2026-12-24 실측에서 한 번
 * 방문에 30~78건이 더 나갔고, Vercel 무료 플랜의 ISR 읽기(최근 30일 100만)를 75.8%까지 채웠다.
 * 한도를 넘으면 사이트가 멈출 수 있어 껐다. 링크를 누르면 그때 받아 오므로 이동은 그대로 된다.
 * 새 화면을 만들 때도 next/link 대신 이 파일을 쓸 것(lib/app-link.test.ts가 확인한다).
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
