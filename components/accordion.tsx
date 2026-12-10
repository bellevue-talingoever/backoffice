"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type Item = { question: string; answer: React.ReactNode; category?: string };

export function Accordion({ items, className }: { items: Item[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-bold transition-colors hover:text-accent sm:text-lg"
              >
                {item.question}
                <ChevronDown
                  className={cn("size-5 shrink-0 text-muted-2 transition-transform duration-[var(--duration-base)]", isOpen && "rotate-180 text-accent")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={!isOpen} className="pb-6 text-sm leading-relaxed text-muted sm:pr-10">
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
