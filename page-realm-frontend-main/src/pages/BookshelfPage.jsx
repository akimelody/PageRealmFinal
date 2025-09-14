// src/pages/BookshelfPage.jsx
import { useMemo, useState } from "react";
import HomePageHeader from "@/components/Header/HomePageHeader";
import ClassNavbar from "@/components/Navbar/ClassNavbar";
import BookshelfSearchBar from "@/components/Bookshelf/BookshelfSearchBar";
import LibrarySidebar from "@/components/Bookshelf/LibrarySidebar";
import BooksGrid from "@/components/Bookshelf/BooksGrid";
import Modal from "@/components/common/Modal";
import { getBookDetail } from "@/api/books";
import AddToListDialog from "@/components/Bookshelf/AddToListDialog";
import { normalizeCoverUrl } from "@/utils/coverUrl";

export default function BookshelfPage({ currentUserId }) {
  // 假設還沒有登入功能，先硬編 userId=1
  const userId = useMemo(() => currentUserId ?? 1, [currentUserId]);

  // 篩選條件（類別、關鍵字）
  const [filters, setFilters] = useState({ category: "", q: "" });

  // 當前顯示的自訂書單（沒選就是顯示「所有已擁有書」）
  const [activeListId, setActiveListId] = useState("");

  // 詳情彈窗 state
  const [detail, setDetail] = useState({ open: false, data: null });

  // 加入書單彈窗 state
  const [adding, setAdding] = useState({ open: false, bookId: null });

  // 打開詳情彈窗（直接呼叫你現成的商品詳情 API）
  async function openDetail(bookId) {
    try {
      const data = await getBookDetail(bookId);
      setDetail({ open: true, data });
    } catch (e) {
      console.error("getBookDetail error:", e);
    }
  }

  return (
    <div className="bg-white flex flex-col gap-0.5 items-center pb-[150px]">
      <div
        aria-hidden
        className="absolute inset-0 border border-[#4b2e2a] pointer-events-none"
      />
      <HomePageHeader />
      <ClassNavbar />

      <main className="bg-[#fffdfb] w-full">
        <div className="flex gap-5 px-[26px] py-[15px]">
          {/* 左側功能欄 */}
          <LibrarySidebar
            userId={userId}
            activeListId={activeListId}
            onSelectList={(id) => {
              setFilters({ category: "", q: "" }); // 選書單→清掉搜尋條件
              setActiveListId(id);
            }}
          />

          {/* 右側主區塊 */}
          <section className="bg-white rounded-[4px] grow relative">
            <div className="box-border flex flex-col gap-[26px] p-[10px]">
              {/* 搜尋列（針對個人書櫃） */}
              <BookshelfSearchBar
                onSubmit={({ category, q }) => {
                  setActiveListId(""); // 搜尋模式→清掉書單
                  setFilters({ category, q });
                }}
              />

              {/* 書籍網格（封面卡 5×4） */}
              <BooksGrid
                userId={userId}
                activeListId={activeListId}
                categoryCode={filters.category}
                q={filters.q}
                onShowDetail={openDetail}
                onAddToList={(bookId) =>
                  setAdding({ open: true, bookId })
                }
                onRemoveFromList={async (listId, bookId) => {
                  console.log("TODO: remove from list", listId, bookId);
                }}
              />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 rounded-[4px] border border-[#4b2e2a] shadow-[0_4px_4px_rgba(0,0,0,0.25)] pointer-events-none"
            />
          </section>
        </div>
      </main>

      {/* 詳情彈窗（共用商品頁 API） */}
      <Modal
        open={detail.open}
        onClose={() => setDetail({ open: false, data: null })}
      >
        {!detail.data ? (
          <div>載入中…</div>
        ) : (
          <div className="space-y-2">
            <h2 className="text-xl font-bold">{detail.data.title}</h2>
            <div className="flex gap-4">
              <img
                src={normalizeCoverUrl(detail.data.coverUrl)}
                alt={detail.data.title}
                className="w-40 h-auto rounded border"
              />
              <div className="text-sm leading-6">
                <div>作者：{detail.data.authors}</div>
                <div>出版社：{detail.data.publisherName}</div>
                <div>出版日：{detail.data.publishedDate ?? "-"}</div>
                <div>
                  價格：{detail.data.price} {detail.data.currency}
                </div>
                <p className="mt-2 whitespace-pre-wrap">
                  {detail.data.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 加入書單彈窗 */}
      <AddToListDialog
        open={adding.open}
        onClose={() => setAdding({ open: false, bookId: null })}
        userId={userId}
        bookId={adding.bookId}
      />
    </div>
  );
}
