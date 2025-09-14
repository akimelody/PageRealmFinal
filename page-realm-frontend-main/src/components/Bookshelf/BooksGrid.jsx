// src/components/Bookshelf/BooksGrid.jsx
import { useEffect, useMemo, useState } from "react";
import BookCardCoverOnly from "./BookCardCoverOnly";
import { fetchShelf } from "@/api/shelf";
import { getListItems, removeFromList as apiRemoveFromList } from "@/api/readingLists";

export default function BooksGrid({
  userId,
  activeListId = "",
  categoryCode = "",
  q = "",
  onShowDetail,
  onAddToList,
}) {
  const [page, setPage] = useState(0);
  const size = 20;
  const [data, setData] = useState({ content: [], totalPages: 0 });
  const [version, setVersion] = useState(0); // 強制重抓用
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    (async () => {
      setLoading(true);
      try {
        const res = activeListId
          ? await getListItems(activeListId, page, size)
          : await fetchShelf({ userId, page, size, categoryCode, q });
        if (!ignore) setData(res || { content: [], totalPages: 0 });
      } catch (e) {
        console.error(e);
        if (!ignore) setData({ content: [], totalPages: 0 });
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, [userId, page, size, categoryCode, q, activeListId, version]);

  // 切換查詢條件時回到第一頁
  useEffect(() => {
    setPage(0);
  }, [activeListId, categoryCode, q]);

  const content = useMemo(() => data?.content ?? [], [data]);
  const totalPages = data?.totalPages ?? 0;

  async function handleRemoveFromList(bookId) {
    if (!activeListId) return;
    await apiRemoveFromList(activeListId, bookId);
    // 重置到第一頁並重抓，避免刪到頁尾造成空白
    setPage(0);
    setVersion((v) => v + 1);
  }

  const emptyText = activeListId
    ? "此書單目前沒有書籍。"
    : "你的書櫃目前沒有可顯示的書籍。";

  return (
    <div className="flex flex-col items-center gap-3.5 w-full">
      {/* 空狀態 */}
      {!loading && content.length === 0 && (
        <div className="text-[#4b2e2a] text-[16px] mt-6">{emptyText}</div>
      )}

      {/* 兩列，每列 6 張（與你現有切片一致） */}
      {[0, 1].map((row) => (
        <div key={row} className="flex items-center gap-6 px-5 py-2.5">
          {content.slice(row * 6, row * 6 + 6).map((b) => (
            <BookCardCoverOnly
              key={b.id}
              book={b}
              onShowDetail={onShowDetail}
              onAddToList={onAddToList}
              onRemoveFromList={activeListId ? handleRemoveFromList : undefined}
            />
          ))}
        </div>
      ))}

      {/* 分頁器 */}
      <div className="flex items-center gap-[15px] px-5 py-[30px]">
        <button
          disabled={loading || page <= 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="h-[46px] w-[47px] disabled:opacity-40 border rounded"
        >
          ‹
        </button>

        <div className="bg-white rounded-[3px] border border-[#374c77] px-[15px] py-[9px]">
          <span className="text-[#4b2e2a] text-[18px]">
            {loading ? "載入中…" : `第 ${page + 1} / ${Math.max(1, totalPages)} 頁`}
          </span>
        </div>

        <button
          disabled={loading || page + 1 >= totalPages}
          onClick={() => setPage((p) => Math.min(Math.max(0, totalPages - 1), p + 1))}
          className="h-[46px] w-[47px] disabled:opacity-40 border rounded"
        >
          ›
        </button>
      </div>
    </div>
  );
}
