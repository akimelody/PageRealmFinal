// src/pages/ReaderPage.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { readerApi } from "@/api/reader";

// 開發期先固定，等你串登入後直接改成實際 userId
const USER_ID = 1;

// 將任何回來的 toc 資料正規化為陣列
function normalizeToc(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.chapters)) return raw.chapters;
  // 有些 API 可能回傳物件 { "1": {...}, "2": {...} }
  if (typeof raw === "object") return Object.values(raw);
  return [];
}

export default function ReaderPage() {
  const { bookId } = useParams();
  const [searchParams] = useSearchParams();
  const startPageFromUrl = Number(searchParams.get("p")) || null;

  const [toc, setToc] = useState([]);                 // 一律維持為陣列
  const [pageNo, setPageNo] = useState(1);
  const [pageData, setPageData] = useState(null);     // {contentType, contentUrl, htmlContent, pageNo}
  const [loading, setLoading] = useState(false);

  const [showToc, setShowToc] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);

  const rootRef = useRef(null);
  const saveProgTimer = useRef(null);

  const totalPages = useMemo(() => {
    if (!toc.length) return 0;
    const nums = toc
      .map((c) => Number(c?.lastPageNo))
      .filter((n) => Number.isFinite(n) && n > 0);
    return nums.length ? Math.max(...nums) : 0;
  }, [toc]);

  // 初次載入：抓 TOC、進度、第一頁
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [tocRaw, prog] = await Promise.all([
          readerApi.getToc?.(bookId).catch(() => null), // 如果 readerApi 沒有 getToc 也不炸
          readerApi.getProgress?.(USER_ID, bookId).catch(() => ({ lastPageNo: 1 })),
        ]);
        if (!mounted) return;

        const tocData = normalizeToc(tocRaw);
        setToc(Array.isArray(tocData) ? tocData : []);

        const fallbackFirst = tocData?.[0]?.firstPageNo || 1;
        const start = startPageFromUrl || prog?.lastPageNo || fallbackFirst;
        await loadPage(start);
      } catch (e) {
        // 不要把 404 噴到畫面，保持安靜
        console.warn("Init reader failed (silenced):", e?.message || e);
        // 至少載入第 1 頁嘗試
        await loadPage(1);
      }
    })();
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId]);

  // 儲存閱讀進度（debounce）
  useEffect(() => {
    if (!pageNo) return;
    if (saveProgTimer.current) clearTimeout(saveProgTimer.current);
    saveProgTimer.current = setTimeout(() => {
      readerApi.saveProgress?.(USER_ID, bookId, pageNo).catch(() => {});
    }, 500);
  }, [pageNo, bookId]);

  // 鍵盤操作
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") nextPage();
      else if (e.key === "ArrowLeft") prevPage();
      else if (e.key.toLowerCase() === "f") toggleFullscreen();
      else if (e.key.toLowerCase() === "b") addBookmarkQuick();
      else if (e.key.toLowerCase() === "t") setShowToc((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function loadPage(targetPage) {
    setLoading(true);
    try {
      const data = await readerApi.getPage?.(bookId, targetPage);
      if (data) {
        setPageData(data);
        setPageNo(Number(data.pageNo || targetPage) || 1);
      } else {
        throw new Error("No page data");
      }
    } catch (e) {
      console.warn("loadPage fail (silenced):", e?.message || e);
    } finally {
      setLoading(false);
    }
  }

  async function prevPage() {
    if (pageNo <= 1) return;
    try {
      const data = await readerApi.navigate?.(bookId, pageNo, -1);
      if (data) {
        setPageData(data);
        setPageNo(Number(data.pageNo) || pageNo - 1);
        return;
      }
    } catch {}
    // fallback
    await loadPage(pageNo - 1);
  }

  async function nextPage() {
    if (totalPages && pageNo >= totalPages) return;
    try {
      const data = await readerApi.navigate?.(bookId, pageNo, +1);
      if (data) {
        setPageData(data);
        setPageNo(Number(data.pageNo) || pageNo + 1);
        return;
      }
    } catch {}
    // fallback
    await loadPage(pageNo + 1);
  }

  async function jumpToChapter(chapterId) {
    try {
      const res = await readerApi.firstPageOfChapter?.(bookId, chapterId);
      const target = Number(res?.pageNo) || 1;
      await loadPage(target);
      setShowToc(false);
    } catch (e) {
      console.warn("jumpToChapter fail:", e?.message || e);
    }
  }

  function toggleFullscreen() {
    const el = rootRef.current || document.documentElement;
    if (!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  async function refreshBookmarks() {
    try {
      const data = await readerApi.listBookmarks?.(USER_ID, bookId).catch(() => []);
      setBookmarks(Array.isArray(data) ? data : []);
    } catch {}
  }

  async function addBookmarkQuick() {
    const title = prompt("書籤標題", `p.${pageNo}`);
    if (!title) return;
    await readerApi.addBookmark?.(USER_ID, bookId, pageNo, title).catch(() => {});
    await refreshBookmarks();
    setShowBookmarks(true);
  }
  async function renameBookmark(id, oldTitle) {
    const title = prompt("重新命名書籤", oldTitle);
    if (!title) return;
    await readerApi.renameBookmark?.(id, title).catch(() => {});
    await refreshBookmarks();
  }
  async function removeBookmark(id) {
    if (!confirm("確定刪除這個書籤？")) return;
    await readerApi.deleteBookmark?.(id).catch(() => {});
    await refreshBookmarks();
  }

  function PageViewport() {
    if (!pageData) return null;
    if (pageData.contentType === "image") {
      // 確保 contentUrl 是 HTTP 路徑，不要是 file://
      return (
        <img
          src={pageData.contentUrl}
          alt={`p.${pageData.pageNo}`}
          className="max-h-full max-w-full object-contain select-none"
          draggable={false}
          onError={(e) => {
            // 圖片 404 時給個淡淡的占位
            e.currentTarget.outerHTML =
              `<div style="padding:16px;border-radius:12px;background:#222;color:#bbb">圖片載入失敗：${pageData.contentUrl}</div>`;
          }}
        />
      );
    }
    // html / xhtml / text
    return (
      <div
        className="prose dark:prose-invert max-w-none px-6 py-8 bg-white text-black dark:bg-neutral-900 dark:text-neutral-100 rounded-xl shadow"
        dangerouslySetInnerHTML={{ __html: pageData.htmlContent || "" }}
      />
    );
  }

  const safeToc = Array.isArray(toc) ? toc : [];

  return (
    <div ref={rootRef} className="h-screen w-screen bg-[#111] text-neutral-100 flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-black/60 backdrop-blur sticky top-0 z-20">
        <button onClick={() => setShowToc(v => !v)} className="px-3 py-1.5 rounded-lg hover:bg-white/10">目錄</button>
        <button onClick={async () => { await refreshBookmarks(); setShowBookmarks(v => !v); }} className="px-3 py-1.5 rounded-lg hover:bg-white/10">書籤</button>
        <button onClick={toggleFullscreen} className="px-3 py-1.5 rounded-lg hover:bg白/10">全螢幕</button>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm opacity-80">p.{pageNo}{totalPages ? ` / ${totalPages}` : ""}</span>
          <input
            type="range"
            min={1}
            max={totalPages || Math.max(pageNo, 1)}
            value={pageNo}
            onChange={(e) => setPageNo(Number(e.target.value))}
            onMouseUp={(e) => loadPage(Number(e.currentTarget.value))}
            onTouchEnd={(e) => loadPage(Number(e.currentTarget.value))}
            className="w-44 md:w-64"
          />
          <button onClick={addBookmarkQuick} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20">＋書籤</button>
        </div>
      </div>

      {/* Reading Stage */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        <button
          onClick={prevPage}
          className="absolute left-0 top-0 h-full w-1/4 opacity-0 hover:opacity-10 bg-white transition"
          aria-label="prev"
          title="上一頁 (←)"
        />
        <button
          onClick={nextPage}
          className="absolute right-0 top-0 h-full w-1/4 opacity-0 hover:opacity-10 bg白 transition"
          aria-label="next"
          title="下一頁 (→)"
        />
        <div className="max-h-[calc(100vh-56px)] max-w-[90vw] flex items-center justify-center">
          {loading ? (
            <div className="px-6 py-3 rounded-lg bg-white/10">載入中…</div>
          ) : (
            <PageViewport />
          )}
        </div>
      </div>

      {/* TOC Drawer */}
      {showToc && (
        <div className="fixed left-0 top-0 h-full w-[320px] max-w-[80vw] bg-neutral-900/95 backdrop-blur z-30 shadow-xl border-r border-white/10 overflow-y-auto">
          <div className="p-3 flex items-center justify-between border-b border-white/10">
            <h3 className="font-semibold">目錄</h3>
            <button onClick={() => setShowToc(false)} className="px-2 py-1 hover:bg-white/10 rounded">✕</button>
          </div>
          <ul className="p-2">
            {safeToc.map((c, i) => (
              <li key={c.chapterId ?? i}>
                <button
                  onClick={() => jumpToChapter(c.chapterId ?? c.id ?? i + 1)}
                  className="w-full text-left px-3 py-2 rounded hover:bg-white/10"
                >
                  <div className="text-sm opacity-70">第 {c.idx ?? i + 1} 章</div>
                  <div className="truncate">{c.title ?? "(未命名章節)"}</div>
                  {(c.firstPageNo || c.lastPageNo) && (
                    <div className="text-xs opacity-60">p.{c.firstPageNo ?? "?"}–{c.lastPageNo ?? "?"}</div>
                  )}
                </button>
              </li>
            ))}
            {!safeToc.length && <li className="opacity-60 text-sm px-3 py-2">此書沒有章節資訊</li>}
          </ul>
        </div>
      )}

      {/* Bookmarks Panel */}
      {showBookmarks && (
        <div className="fixed right-0 top-0 h-full w-[360px] max-w-[85vw] bg-neutral-900/95 backdrop-blur z-30 shadow-xl border-l border-white/10 overflow-y-auto">
          <div className="p-3 flex items-center justify-between border-b border白/10">
            <h3 className="font-semibold">書籤</h3>
            <button onClick={() => setShowBookmarks(false)} className="px-2 py-1 hover:bg白/10 rounded">✕</button>
          </div>
          <div className="p-2">
            <button onClick={addBookmarkQuick} className="mb-2 px-3 py-2 rounded bg白/10 hover:bg白/20">
              ＋ 新增書籤（目前頁 p.{pageNo}）
            </button>
            <ul className="space-y-2">
              {bookmarks.map((b) => (
                <li key={b.id} className="p-2 rounded border border白/10 hover:bg白/5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => loadPage(b.pageNo)}
                      className="text-left flex-1"
                      title={`前往 p.${b.pageNo}`}
                    >
                      <div className="font-medium truncate">{b.title}</div>
                      <div className="text-xs opacity-60">p.{b.pageNo} · {new Date(b.updatedAt).toLocaleString()}</div>
                    </button>
                    <div className="flex items-center gap-1">
                      <button onClick={() => renameBookmark(b.id, b.title)} className="px-2 py-1 text-xs rounded hover:bg白/10">改名</button>
                      <button onClick={() => removeBookmark(b.id)} className="px-2 py-1 text-xs rounded hover:bg白/10">刪除</button>
                    </div>
                  </div>
                </li>
              ))}
              {!bookmarks.length && <li className="text-sm opacity-70 p-2">尚無書籤</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
