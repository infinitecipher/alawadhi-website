"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface SimpleAccordionProps {
  items: AccordionItemData[];
  className?: string;
  itemClassName?: string;
}

export function SimpleAccordion({ items, className, itemClassName }: SimpleAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={cn("rounded-2xl border overflow-hidden", itemClassName)}
            style={{ backgroundColor: "#F5F0E8", borderColor: "#DDD9D4" }}
          >
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span
                className="text-sm md:text-base font-sans font-medium"
                style={{ color: "#2B2B2B" }}
              >
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className="flex-shrink-0 transition-transform duration-300"
                style={{
                  color: "#9A9690",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{
                maxHeight: isOpen ? "600px" : "0px",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="px-6 pb-5">
                <p className="text-sm font-sans leading-relaxed" style={{ color: "#9A9690" }}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
