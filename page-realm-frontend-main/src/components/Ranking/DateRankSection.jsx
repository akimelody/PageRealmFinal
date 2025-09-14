import api from "@/api/client";
import { useEffect, useMemo, useState } from "react";
import RankNavButtons from "./parts/RankNavButtons";
import BookCard from "./parts/BookCard";

// Tabs for 日/週/月
function DateTabs({ active, onChange }) {
  const tabs = [
    { key: "day", label: "日排行", range: "day" },
    { key: "week", label: "週排行", range: "week" },
    { key: "month", label: "月排行", range: "month" },
  ];
  return (
    <div
      className="mt-[25px] box-border content-stretch cursor-pointer flex items-start justify-start overflow-clip px-0 py-px relative shrink-0"
      data-name="DateRankBtnWrapper"
    >
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t)}
          className={`px-[15px] py-[7px] ${
            active.key === t.key ? "text-[#c86b42]" : "text-[#4b2e2a]"
          }`}
          aria-selected={active.key === t.key}
        >
          <div className="flex flex-col font-['Inter:Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-nowrap tracking-[-0.6px]">
            <h2 className="block leading-[1.1] whitespace-pre">{t.label}</h2>
          </div>
        </button>
      ))}
    </div>
  );
}

function BookRow({ row }) {
  return (
    <div className="relative shrink-0 w-full" data-name="BookInfoCardWrapper">
      <div className="flex flex-row items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[50px] py-5 relative w-full">
          {row.map((b) => (
            <BookCard
              key={b.id}
              book={{
                id: b.id,
                title: b.title,
                authors: b.authors,
                price: b.price,
                coverUrl: b.coverUrl,
                href: `/product/${b.id}`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/**
 * DateRankSection: 三合一（日/週/月），帶有 Tabs
 * 用法：
 * <DateRankSection limit={36} />
 */
export default function DateRankSection({ limit = 36, onMore }) {
  const tabs = [
    { key: "day", label: "日排行", range: "day" },
    { key: "week", label: "週排行", range: "week" },
    { key: "month", label: "月排行", range: "month" },
  ];

  const [active, setActive] = useState(tabs[0]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [pageIdx, setPageIdx] = useState(0);

  const chunkSize = 7;
  const chunks = useMemo(() => chunk(rows, chunkSize), [rows]);

  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    setErr("");
    setRows([]);
    setPageIdx(0);

    const url = `/api/ranks/by-date?range=${encodeURIComponent(
      active.range
    )}&limit=${limit}`;

    api.get(url, { signal: ac.signal })
      .then((res) => setRows(res.data))
      .catch((e) => { if (e.name !== "CanceledError" && e.message !== "canceled") setErr(e.response?.data?.message || e.message); })
      .finally(() => setLoading(false));


      return () => ac.abort();
    }, [active, limit]);

  const handlePrev = () => {
    if (chunks.length === 0) return;
    setPageIdx((p) => (p - 1 + chunks.length) % chunks.length);
  };
  const handleNext = () => {
    if (chunks.length === 0) return;
    setPageIdx((p) => (p + 1) % chunks.length);
  };

  return (
    <section
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="DateRankSection"
    >
      <div className="flex flex-col items-end overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[18px] items-end justify-start px-10 py-4 relative w-full">
          <div className="relative rounded-md shrink-0 w-full" data-name="DateRankForm">
            <div className="content-stretch flex flex-col items-start justify-start overflow-clip relative w-full">
              {/* 標題區：左邊 Tabs，右邊導航按鈕 */}
              <div className="bg-[#fffdfb] relative shrink-0 w-full flex items-center justify-between px-5 py-[5px]">
                <DateTabs active={active} onChange={setActive} />
                <RankNavButtons
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onMore={onMore}
                />
              </div>

              {loading && <div className="px-[50px] py-5">載入中…</div>}
              {err && (
                <div className="px-[50px] py-5 text-red-600">載入失敗：{err}</div>
              )}
              {!loading && !err && chunks.length === 0 && (
                <div className="px-[50px] py-5">
                  目前沒有資料（請確認最近
                  {active.range === "day"
                    ? " 1 天"
                    : active.range === "week"
                    ? " 7 天"
                    : " 30 天"} 內是否有書籍）
                </div>
              )}
              {!loading && !err && chunks.length > 0 && (
                <BookRow row={chunks[pageIdx]} />
              )}
            </div>
            <div
              aria-hidden="true"
              className="absolute border border-[#c8cbd4] border-solid inset-0 pointer-events-none rounded-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
