// src/pages/SearchPage.jsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

import HomePageHeader from "@/components/Header/HomePageHeader";
import ClassNavbar from "@/components/Navbar/ClassNavbar";
import BookCard from "@/components/Ranking/parts/BookCard";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

const PAGE_SIZE = 21; // 7 × 3
const GRID_COLS = 7;  // 每列 7 本

function SearchForm({ children }) {
  return (
    <div className="relative rounded-[6px] shrink-0 w-full" data-name="SearchForm">
      <div className="content-stretch flex flex-col items-start justify-start overflow-clip relative w-full">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#4b2e2a] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
      />
    </div>
  );
}

// ---- 前端 fallback 排序邏輯（當後端沒實作 sort 時用）----
function sortBooks(list, sort) {
  const arr = [...list];
  const safeNum = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  const safeDate = (v) => {
    const t = v ? Date.parse(v) : NaN;
    return Number.isFinite(t) ? t : 0;
  };

  switch (sort) {
    case "priceAsc":
      arr.sort((a, b) => safeNum(a.price) - safeNum(b.price));
      break;
    case "priceDesc":
      arr.sort((a, b) => safeNum(b.price) - safeNum(a.price));
      break;
    case "latest":
      // 盡量取 publishedDate，其次 createdAt/updatedAt
      arr.sort((a, b) =>
        (safeDate(b.publishedDate) || safeDate(b.createdAt) || safeDate(b.updatedAt))
        - (safeDate(a.publishedDate) || safeDate(a.createdAt) || safeDate(a.updatedAt))
      );
      break;
    case "relevance":
    default:
      // relevance 交給後端；若後端沒處理，就保持原順序
      break;
  }
  return arr;
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [booksRaw, setBooksRaw] = useState([]);   // 後端回來的原始資料
  const [loading, setLoading] = useState(false);

  const q = (params.get("q") || "").trim();
  const category = (params.get("category") || "").trim();
  const sort = (params.get("sort") || "relevance").trim(); // ← 新增讀取 sort
  const page = Math.max(1, Number(params.get("page") || 1));

  const classItems = useMemo(
    () => [
      { key: "ALL", label: "綜合" },
      { key: "MANGA", label: "漫畫", code: "MANGA" },
      { key: "LN", label: "輕小說", code: "LN" },
      { key: "LIT", label: "文學", code: "LIT" },
      { key: "PRACTICAL", label: "實用書", code: "PRACTICAL" },
      { key: "JP", label: "日文書", code: "JP" },
      { key: "MAG", label: "雜誌", code: "MAG" },
    ],
    []
  );

  const handleClassChange = (key) => {
    const item = classItems.find((i) => i.key === key);
    const next = new URLSearchParams(params);
    next.set("page", "1");
    if (!item || key === "ALL") next.delete("category");
    else next.set("category", item.code || key);
    setParams(next, { replace: true });
  };

  // 取資料：把 sort 一起丟給後端（若未支援，下面會 fallback）
  // 放在檔案頂部或組件外也可：讀團隊的 .env 變數
const API_BASE = import.meta.env.VITE_API_URL?.trim() || "";

useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      setLoading(true);

      // 一律先建 URL 物件（避免 base 為空導致 Invalid base URL）
      const base = API_BASE || window.location.origin; // 有環境變數就用絕對位址；沒有就退回同源
      const url = new URL("/api/search", base);

      // 組查詢參數：只塞有值的
      const qs = new URLSearchParams();
      if (category) qs.set("category", category);
      if (q) qs.set("q", q);
      if (sort) qs.set("sort", sort);
      url.search = qs.toString();

      const resp = await fetch(url.toString(), { signal: controller.signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      const data = await resp.json();
      const list = Array.isArray(data) ? data : data?.content ?? [];
      setBooksRaw(list);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Search fetch error:", err);
        setBooksRaw([]);
      }
    } finally {
      setLoading(false);
    }
  }

  load();
  return () => controller.abort();
}, [q, category, sort]);


  // 如果後端沒做排序，前端 fallback
  const booksSorted = useMemo(() => sortBooks(booksRaw, sort), [booksRaw, sort]);

  const totalPages = Math.max(1, Math.ceil(booksSorted.length / PAGE_SIZE));
  const pageBooks = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return booksSorted.slice(start, start + PAGE_SIZE);
  }, [booksSorted, page]);

  const goPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(Math.min(Math.max(1, p), totalPages)));
    setParams(next, { replace: true });
  };

  const changeSort = (value) => {
    const next = new URLSearchParams(params);
    next.set("sort", value);
    next.set("page", "1");
    setParams(next, { replace: true });
  };

  return (
    <div className="bg-white min-h-dvh flex flex-col">
      <HomePageHeader />

      <ClassNavbar
        items={classItems}
        activeKey={classItems.find((i) => i.code === category)?.key ?? "ALL"}
        onChange={handleClassChange}
      />

      <section className="bg-white relative shrink-0 w-full" data-name="SearchSection">
        <div className="flex flex-col items-end overflow-clip relative size-full">
          <div className="box-border content-stretch flex flex-col gap-[18px] items-end justify-start px-10 py-4 relative w-full">

            <SearchForm>
              {/* 上方搜尋條（包含排序） */}
              <div className="pt-8 bg-[#fffdfb] relative shrink-0 w-full" data-name="SearchBar">
                <div className="flex flex-row items-center overflow-clip relative size-full">
                  <div className="box-border content-stretch flex items-center justify-between px-5 py-[5px] relative w-full">
                    <div className="text-[24px] leading-none font-bold flex items-center gap-3">
                      <span className="text-[#374c77]">{q || "全部"}</span>
                      <span className="text-[#4b2e2a]">搜尋結果：</span>
                      {!loading && (
                        <span className="text-[#4b2e2a] text-[16px]">
                          共 {booksSorted.length.toLocaleString("zh-TW")} 本
                        </span>
                      )}
                    </div>

                    {/* 排序下拉：雙軌（改 URL，同時丟到後端；後端沒做就前端 fallback） */}
                    <div className="h-[32px] rounded border border-[#c8cbd4] px-3 flex items-center">
                      <select
                        className="outline-none bg-transparent"
                        value={sort}
                        onChange={(e) => changeSort(e.target.value)}
                        aria-label="排序方式"
                      >
                        <option value="relevance">相關度</option>
                        <option value="latest">上架新→舊</option>
                        <option value="priceAsc">價格低→高</option>
                        <option value="priceDesc">價格高→低</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* 上方分頁 */}
              <Pager page={page} totalPages={totalPages} onPage={goPage} />

              {/* 結果 7×3 */}
              <div className="max-w-[1400px] mx-auto w-full px-6 pb-6">
                {loading ? (
                  <div className="py-16 text-center text-[#4b2e2a]">載入中…</div>
                ) : pageBooks.length === 0 ? (
                  <div className="py-16 text-center text-[#4b2e2a]">查無結果</div>
                ) : (
                  <div
                    className="grid gap-x-8 gap-y-6"
                    style={{ gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0,1fr))` }}
                  >
                    {pageBooks.map((b) => (
                      <BookCard key={b.id ?? `${b.title}-${b.coverUrl}`} book={b} />
                    ))}
                  </div>
                )}
              </div>

              {/* 下方分頁 */}
              <Pager page={page} totalPages={totalPages} onPage={goPage} />
            </SearchForm>

          </div>
        </div>
      </section>
    </div>
  );
}

function Pager({ page, totalPages, onPage }) {
  return (
    <div className="pb-8 bg-[#fffdfb] relative shrink-0 w-full" data-name="SearchPageWrapper">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-center justify-center px-5 py-[5px] relative w-full">
          <div className="box-border content-stretch flex gap-[15px] items-center justify-center overflow-clip px-2.5 py-1 relative shrink-0">
            <button onClick={() => onPage(page - 1)} disabled={page <= 1} className="px-3 py-1 disabled:opacity-40">上一頁</button>
            <PageLink cur={page} to={1} />
            {page > 3 && <span>…</span>}
            {[-1, 0, 1]
              .map((d) => page + d)
              .filter((p) => p > 1 && p < totalPages)
              .map((p) => <PageLink key={p} cur={page} to={p} />)}
            {page < totalPages - 2 && <span>…</span>}
            {totalPages > 1 && <PageLink cur={page} to={totalPages} />}
            <button onClick={() => onPage(page + 1)} disabled={page >= totalPages} className="px-3 py-1 disabled:opacity-40">下一頁</button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#c8cbd4] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function PageLink({ cur, to }) {
  const isActive = cur === to;
  const cls = isActive ? "text-[#374c77] font-bold" : "text-[#4b2e2a]";
  const sp = new URLSearchParams(window.location.search);
  sp.set("page", String(to));
  return <Link className={cls} to={`?${sp.toString()}`}>{to}</Link>;
}

