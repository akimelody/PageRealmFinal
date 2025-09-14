// src/components/Ranking/DateRankSection.jsx
import React, { useMemo, useState } from "react";
import RankNavButtons from "./parts/RankNavButtons";
import BookCard from "./parts/BookCard";

function DateTabs({ active, onChange }) {
  const tabs = [
    { key: "day",   label: "日" },
    { key: "week",  label: "週" },
    { key: "month", label: "月" },
  ];
  return (
    <div className="inline-flex rounded-full bg-white p-1 border border-zinc-200 shadow-sm" role="tablist" aria-label="日期排行榜">
      {tabs.map((t) => {
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            role="tab"
            aria-selected={isActive}
            className={"px-4 h-9 rounded-full text-sm font-medium transition " + (isActive ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100")}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export default function DateRankSection({ limit = 25, data = [] }) {
  const [tab, setTab] = useState("day");
  const [offset, setOffset] = useState(0);

  const allItems = useMemo(() => {
    return Array.isArray(data) ? data.slice(0, limit) : [];
  }, [data, limit]);

  const pageSize = 5;
  const pageCount = Math.ceil(allItems.length / pageSize) || 1;
  const pageIndex = Math.min(Math.floor(offset / pageSize), pageCount - 1);
  const start = pageIndex * pageSize;
  const visible = allItems.slice(start, start + pageSize);

  const onPrev = () => setOffset((p) => (p - pageSize + allItems.length) % (Math.max(allItems.length, pageSize)));
  const onNext = () => setOffset((p) => (p + pageSize) % (Math.max(allItems.length, pageSize)));
  const onMore = () => { console.log("More clicked for", tab); /* 等你接功能 */ };

  return (
    <section className="bg-white w-full" data-name="DateRankSection">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">日／週／月 排行</h2>
        <DateTabs active={tab} onChange={(k) => { setTab(k); setOffset(0); }} />
      </div>

      <div className="flex items-center gap-4">
        <RankNavButtons onPrev={onPrev} onNext={onNext} onMore={onMore} />
        <div className="grid grid-cols-5 gap-4 flex-1">
          {visible.map((book, i) => (
            <BookCard key={book.id ?? i} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
