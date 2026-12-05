"use client";

import { useRef, useState } from "react";

// 계산기 공용 입력 필드 — 금액·숫자

const inputClass =
  "w-full rounded-xl border border-border-soft bg-card px-4 py-2.5 text-base outline-none transition-colors focus:border-accent";

export function MoneyField({
  label,
  hint,
  unit = "만원",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  hint?: string;
  unit?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="mb-5 block">
      <span className="mb-1.5 block font-bold">
        {label}
        {hint && <span className="ml-2 text-xs font-normal text-muted">{hint}</span>}
      </span>
      <span className="flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[^\d.,]/g, "");
            onChange(cleaned);
          }}
        />
        <span className="shrink-0 text-sm text-muted">{unit}</span>
      </span>
    </label>
  );
}

/** "1,234.5" → 숫자. 비어 있거나 숫자가 아니면 null */
export function parseMoney(s: string): number | null {
  const cleaned = s.replace(/,/g, "").trim();
  if (cleaned === "") return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function DateField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="mb-5 block">
      <span className="mb-1.5 block font-bold">
        {label}
        {hint && <span className="ml-2 text-xs font-normal text-muted">{hint}</span>}
      </span>
      <input
        type="date"
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

/** 결과 카드의 글자를 공유용 줄글로 모은다 — 항목(dt)과 값(dd)을 한 줄로, 긴 안내문은 뺀다. */
function cardText(root: HTMLElement): string {
  const lines: string[] = [];
  root.querySelectorAll("p, li, dt, tr").forEach((el) => {
    if (el.tagName === "DT") {
      const dd = el.nextElementSibling;
      const value = dd && dd.tagName === "DD" ? dd.textContent ?? "" : "";
      lines.push(`${el.textContent ?? ""} ${value}`);
    } else if (el.tagName === "TR") {
      lines.push(Array.from(el.children).map((c) => c.textContent ?? "").join(" "));
    } else if (!el.querySelector("p, li, dt, tr")) {
      lines.push(el.textContent ?? "");
    }
  });
  return lines
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l !== "" && l.length <= 90)
    .join("\n");
}

export function ResultCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // 입력값은 주소에 넣지 않는다 — 화면에 보이는 결과 글자와 이 페이지 주소만 내보낸다.
  const shareText = () => {
    const body = bodyRef.current ? cardText(bodyRef.current) : "";
    return `[${title}]\n${body}\n\n${document.title}\n${location.origin}${location.pathname}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한이 없으면 조용히 넘어간다
    }
  };

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text: shareText() });
      } catch {
        // 사용자가 공유 창을 닫은 경우
      }
    } else {
      await copy();
    }
  };

  const buttonClass =
    "rounded-xl border border-border-soft px-4 py-2.5 text-sm font-bold text-accent-strong transition-colors hover:border-accent";

  return (
    <div className="mt-6 rounded-2xl border-2 border-accent bg-card p-5 shadow-sm">
      <p className="mb-3 text-sm font-bold text-accent-strong">{title}</p>
      <div ref={bodyRef}>{children}</div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-soft pt-4">
        <button type="button" onClick={copy} className={buttonClass}>
          결과 복사
        </button>
        <button type="button" onClick={share} className={buttonClass}>
          공유하기
        </button>
        <span role="status" aria-live="polite" className="text-sm text-muted">
          {copied ? "복사했습니다" : ""}
        </span>
      </div>
    </div>
  );
}
