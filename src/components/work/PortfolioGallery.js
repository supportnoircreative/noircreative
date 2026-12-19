"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolio, portfolioCategories } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const FILTERS = [{ id: "all", label: "All" }, ...portfolioCategories];
const labelFor = (id) => portfolioCategories.find((c) => c.id === id)?.label ?? id;

/* "All" deals the categories out round-robin so the masonry columns (which
   fill top to bottom) mix logos, covers and illustration instead of stacking
   one category per column. */
const ALL = (() => {
  const groups = portfolioCategories.map((c) => portfolio.filter((p) => p.category === c.id));
  const out = [];
  for (let i = 0; out.length < portfolio.length; i++) {
    for (const g of groups) if (g[i]) out.push(g[i]);
  }
  return out;
})();

/**
 * Filterable masonry gallery of design work, with a full-size viewer.
 * The viewer is a native <dialog> (Escape, focus trap and inert page for free);
 * arrow keys and the side buttons step through the current filter's items.
 */
export function PortfolioGallery() {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);
  const dialogRef = useRef(null);

  const items = filter === "all" ? ALL : portfolio.filter((p) => p.category === filter);
  const current = openIndex === null ? null : items[openIndex];

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (current && !el.open) el.showModal();
    if (!current && el.open) el.close();
  }, [current]);

  const close = () => setOpenIndex(null);
  const step = (d) => setOpenIndex((i) => (i === null ? i : (i + d + items.length) % items.length));

  return (
    <div>
      <div role="group" aria-label="Filter work by category" className="mb-10 flex flex-wrap justify-center gap-2.5">
        {FILTERS.map((f) => {
          const count = f.id === "all" ? portfolio.length : portfolio.filter((p) => p.category === f.id).length;
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full border px-[18px] py-2 text-[13.5px] font-medium transition-colors duration-200",
                active
                  ? "border-lime bg-lime text-ink"
                  : "border-(--line-strong) text-body hover:border-text-1 hover:text-text-1"
              )}
            >
              {f.label} <span className={cn("ml-1 font-mono text-[11px]", active ? "opacity-70" : "text-ash")}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="m-0 list-none columns-1 gap-4 p-0 sm:columns-2 lg:columns-3">
        {items.map((p, i) => (
          <li key={p.id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-card-sm border border-(--line) bg-ink-raised text-left"
            >
              <img
                src={p.thumb}
                alt={p.title}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 ease-(--ease) group-hover:scale-[1.03]"
              />
              {p.url && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[rgba(8,20,48,.78)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone">
                  Live site <ArrowUpRight size={11} />
                </span>
              )}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-[linear-gradient(transparent,rgba(8,20,48,.85))] px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-[13.5px] font-medium text-bone">{p.title}</span>
                <span className="flex-none font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#ff8080]">
                  {labelFor(p.category)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={current?.title}
        className="portfolio-dialog m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-[rgba(4,10,26,.88)]"
      >
        {current && (
          <div className="flex h-[100dvh] w-[100vw] items-center justify-center p-4 sm:p-14">
            <figure className="m-0 flex max-h-full flex-col items-center gap-3">
              <img
                src={current.src}
                alt={current.title}
                width={current.w}
                height={current.h}
                className="max-h-[calc(100dvh-120px)] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />
              <figcaption className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[13px] text-bone">
                <span>
                  {current.title}
                  <span className="ml-2 font-mono text-[11px] text-[#9aa0a6]">
                    {openIndex + 1} / {items.length}
                  </span>
                </span>
                {current.url && (
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-1.5 text-[12.5px] font-semibold text-ink hover:bg-[#ff5656]"
                  >
                    Visit live site <ArrowUpRight size={14} />
                  </a>
                )}
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-white/20 bg-[rgba(8,20,48,.7)] text-bone hover:border-white/50"
            >
              <X size={18} />
            </button>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[rgba(8,20,48,.7)] text-bone hover:border-white/50"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[rgba(8,20,48,.7)] text-bone hover:border-white/50"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
