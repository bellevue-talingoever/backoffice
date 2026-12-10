"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const now = () => Math.floor(Date.now() / 1000);

type Units = { days: string; hours: string; minutes: string; seconds: string };

export function Countdown({ date, eyebrow, dateLabel, openLabel, units, className }: { date: string; eyebrow: string; dateLabel: string; openLabel: string; units: Units; className?: string }) {
  const current = useSyncExternalStore(subscribe, now, () => null);
  const target = Math.floor(new Date(date).getTime() / 1000);
  const left = current === null ? null : Math.max(0, target - current);
  if (left === 0) return <p className={cn("label-caps text-accent", className)}>{openLabel}</p>;
  const parts: [keyof Units, number | null][] = [
    ["days", left === null ? null : Math.floor(left / 86400)],
    ["hours", left === null ? null : Math.floor((left % 86400) / 3600)],
    ["minutes", left === null ? null : Math.floor((left % 3600) / 60)],
    ["seconds", left === null ? null : left % 60],
  ];
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <p className="eyebrow text-muted-2">
        {eyebrow} <span className="text-foreground">{dateLabel}</span>
      </p>
      <ol aria-hidden="true" className="flex gap-2 sm:gap-3">
        {parts.map(([key, v]) => (
          <li key={key} className="flex min-w-16 flex-col items-center gap-1.5 rounded-(--radius-input) border border-line bg-ink/60 px-3 py-3 backdrop-blur-md sm:min-w-20">
            <span className="numeral text-2xl tabular-nums sm:text-3xl">{v === null ? "--" : String(v).padStart(key === "days" ? 1 : 2, "0")}</span>
            <span className="text-[10px] font-bold tracking-[0.14em] text-muted-2 uppercase">{units[key]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
