import api from "@/api/client";
import { useEffect, useMemo, useState } from "react";
import HotTag from "./parts/HotTag";
import RankNavButtons from "./parts/RankNavButtons";
import BookCard from "./parts/BookCard";


function ClassRankTitle({ title }) {
  return (
    <div className="mt-[25px] box-border content-stretch flex gap-3 items-center justify-center overflow-clip px-[15px] py-[7px] relative shrink-0" data-name="ClassRankTitle">
      <div className="flex flex-col font-['Inter:Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#4b2e2a] text-[24px] text-nowrap tracking-[-0.6px]">
        <h2 className="block leading-[1.1] whitespace-pre">{title}</h2>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <HotTag />
      </div>
    </div>
  );
}

function ClassRankingTitle({ title, onPrev, onNext, onMore }) {
  return (
    <div className="bg-[#fffdfb] relative shrink-0 w-full" data-name="ClassRankingTitle">
      <div className="flex flex-row items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-center justify-between px-5 py-[5px] relative w-full">
          <ClassRankTitle title={title} />
          <RankNavButtons onPrev={onPrev} onNext={onNext} onMore={onMore} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#c8cbd4] border-[0px_0px_2px] border-dashed inset-0 pointer-events-none" />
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
 * 用法：
 * - 全站綜合：<ClassRankSection title="綜合熱門排行" all limit={36} />
 * - 依主類別：<ClassRankSection title="輕小說熱門排行" categoryCode="LN" limit={36} />
 * - 依標籤：  <ClassRankSection title="少年熱門排行" tagName="少年" limit={36} />
 *   （三者擇一，優先順序：categoryCode > tagName > all）
 */
export default function ClassRankSection({ title = "熱門排行", categoryCode, tagName, all = false, limit = 36, onMore }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [pageIdx, setPageIdx] = useState(0);

  const chunkSize = 7; // 一列 6 本
  const chunks = useMemo(() => chunk(rows, chunkSize), [rows]);
  const hasQuery = !!categoryCode || !!tagName || !!all;

  useEffect(() => {
    if (!hasQuery) return;
    const ac = new AbortController();
    setLoading(true);
    setErr("");
    setRows([]);
    setPageIdx(0);

    let url = "";
    if (categoryCode) {
      url = `/api/ranks/by-category?code=${encodeURIComponent(categoryCode)}&limit=${limit}`;
    } else if (tagName) {
      url = `/api/ranks/by-tag?name=${encodeURIComponent(tagName)}&limit=${limit}`;
    } else if (all) {
      url = `/api/ranks/all?limit=${limit}`;
    }

    api.get(url, { signal: ac.signal })
      .then((res) => setRows(res.data))
      .catch((e) => { if (e.name !== "CanceledError" && e.message !== "canceled") setErr(e.response?.data?.message || e.message); })
      .finally(() => setLoading(false));

      return () => ac.abort();
    }, [categoryCode, tagName, all, limit, hasQuery]);

  const handlePrev = () => {
    if (chunks.length === 0) return;
    setPageIdx((p) => (p - 1 + chunks.length) % chunks.length);
  };
  const handleNext = () => {
    if (chunks.length === 0) return;
    setPageIdx((p) => (p + 1) % chunks.length);
  };

  return (
    <section className="bg-[#ffffff] relative shrink-0 w-full" data-name="ClassRankSection">
      <div className="flex flex-col items-end overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[18px] items-end justify-start px-10 py-4 relative w-full">
          <div className="relative rounded-md shrink-0 w-full" data-name="ClassRankForm">
            <div className="content-stretch flex flex-col items-start justify-start overflow-clip relative w-full">
              <ClassRankingTitle title={title} onPrev={handlePrev} onNext={handleNext} onMore={onMore} />
              {!hasQuery && <div className="px-[50px] py-5 text-red-600">請提供 <code>categoryCode</code>、<code>tagName</code> 或加上 <code>all</code>。</div>}
              {hasQuery && loading && <div className="px-[50px] py-5">載入中…</div>}
              {hasQuery && err && <div className="px-[50px] py-5 text-red-600">載入失敗：{err}</div>}
              {hasQuery && !loading && !err && chunks.length === 0 && (
                <div className="px-[50px] py-5">
                  目前沒有資料
                  <span className="ml-2 text-[#8a8a8a]">
                    （請確認：{categoryCode ? `類別 ${categoryCode}` : tagName ? `標籤「${tagName}」` : '全品類'} 是否有書籍）
                  </span>
                </div>
              )}
              {hasQuery && !loading && !err && chunks.length > 0 && (
                <BookRow row={chunks[pageIdx]} />
              )}
            </div>
            <div aria-hidden="true" className="absolute border border-[#c8cbd4] border-solid inset-0 pointer-events-none rounded-md" />
          </div>
        </div>
      </div>
    </section>
  );
}
