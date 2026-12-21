"use client";

import { useId, useState } from "react";

type Item = { id: string; group: string; node: React.ReactNode };

/**
 * Chip filter over server-rendered cards (Ons werk by industry, Inzichten by topic).
 * Chips are toggle buttons (aria-pressed); the result count is announced politely.
 * Changing the filter re-keys the grid so the cards make one short staggered entrance.
 */
export function FilterGrid({
  items,
  options,
  label,
  allLabel,
  countTemplate,
  emptyText,
  className = "grid grid--3",
}: {
  items: Item[];
  options: { value: string; label: string }[];
  label: string;
  allLabel: string;
  countTemplate?: string;
  emptyText?: string;
  className?: string;
}) {
  const [active, setActive] = useState<string>("all");
  const id = useId();
  const visible = active === "all" ? items : items.filter((i) => i.group === active);

  return (
    <div className="filter">
      <div className="filter__bar">
        <p className="filter__label" id={`${id}-label`}>
          {label}
        </p>
        <div className="chips-filter" role="group" aria-labelledby={`${id}-label`}>
          {[{ value: "all", label: allLabel }, ...options].map((o) => (
            <button
              key={o.value}
              type="button"
              className="chip-btn"
              aria-pressed={active === o.value}
              onClick={() => setActive(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
        {countTemplate && (
          <p className="filter__count" aria-live="polite">
            {countTemplate.replace("{n}", String(visible.length))}
          </p>
        )}
      </div>
      {visible.length ? (
        <ul key={active} className={`${className} filter__grid`}>
          {visible.map((item, i) => (
            <li key={item.id} style={{ "--i": i } as React.CSSProperties}>
              {item.node}
            </li>
          ))}
        </ul>
      ) : (
        <p className="filter__empty">{emptyText}</p>
      )}
    </div>
  );
}
