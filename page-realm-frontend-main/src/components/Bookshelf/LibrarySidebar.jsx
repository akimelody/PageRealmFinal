// src/components/Bookshelf/LibrarySidebar.jsx
import { useEffect, useState } from "react";
import { getMyLists, createList, renameList, deleteList } from "@/api/readingLists";

export default function LibrarySidebar({ userId, activeListId, onSelectList }) {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const data = await getMyLists(userId);
      setLists(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setLists([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [userId]);

  async function handleCreate() {
    const name = prompt("請輸入新書單名稱：");
    if (!name || !name.trim()) return;
    try {
      await createList(userId, name.trim(), false);
      await refresh();
    } catch (e) {
      console.error(e);
      alert("建立書單失敗");
    }
  }

  async function handleRename(listId, currentName) {
    const name = prompt("重新命名書單：", currentName ?? "");
    if (!name || name.trim() === currentName) return;

    // 樂觀更新
    const prev = lists;
    setLists(prev.map((l) => (l.id === listId ? { ...l, name: name.trim() } : l)));

    try {
      await renameList(listId, name.trim(), userId);
      await refresh(); // 讓排序 / 更新時間同步
    } catch (e) {
      console.error(e);
      setLists(prev); // 還原
      alert("重新命名失敗");
    }
  }

  async function handleDelete(listId) {
    if (!confirm("確認刪除此書單？此動作無法復原。")) return;

    const prev = lists;
    setLists(prev.filter((l) => l.id !== listId));

    try {
      await deleteList(listId, userId);
      if (String(activeListId) === String(listId)) onSelectList?.("");
      await refresh();
    } catch (e) {
      console.error(e);
      setLists(prev); // 還原
      alert("刪除失敗");
    }
  }

  return (
    <aside className="bg-white relative rounded-[5px] w-[228px]" data-name="LibrarySidebar">
      <div className="box-border flex flex-col gap-6 pb-[30px] pt-5 w-[228px]">
        <div className="flex items-center justify-center gap-[15px]">
          <h3 className="text-[#4b2e2a] text-[24px] font-bold">個人書櫃</h3>
        </div>

        {/* 最近閱讀（保留外觀） */}
        <section>
          <div className="px-[7px]">
            <h4 className="text-[#4b2e2a] text-[20px] font-bold">最近閱讀</h4>
          </div>
          {[...Array(3).keys()].map((i) => (
            <div key={i} className="bg-white rounded-[3px] border-b px-2 py-2 text-[#4b2e2a] text-[14px]">
              作品名
            </div>
          ))}
        </section>

        {/* 書櫃分類（保留） */}
        <section>
          <div className="px-[7px]">
            <h4 className="text-[#4b2e2a] text-[20px] font-bold">書櫃分類</h4>
          </div>
          {["全部", "封存", "系列"].map((t) => (
            <div
              key={t}
              className="bg-white rounded-[6px] border text-center mx-4 my-1 px-6 py-[7px] text-[#4b2e2a] text-[16px]"
            >
              {t}
            </div>
          ))}
        </section>

        {/* 自訂書單 */}
        <section>
          <div className="px-[7px] flex items-center justify-between">
            <h4 className="text-[#4b2e2a] text-[20px] font-bold">自訂書單</h4>
            <button
              className="text-[#374c77] text-[14px] border rounded px-2 py-1 disabled:opacity-50"
              onClick={handleCreate}
              disabled={loading}
              title="新增書單"
            >
              ＋ 新增
            </button>
          </div>

          <div className="flex flex-col gap-1 mt-1">
            {lists.map((l) => (
              <div key={l.id} className="flex items-center mx-2">
                <button
                  onClick={() => onSelectList?.(l.id)}
                  className={`text-left flex-1 px-3 py-2 rounded border-b ${
                    String(activeListId) === String(l.id) ? "bg-[#fffdfb]" : ""
                  }`}
                >
                  {l.name}
                </button>
                <button
                  className="ml-1 text-[13px] border rounded px-2 py-1"
                  title="重新命名"
                  onClick={() => handleRename(l.id, l.name)}
                >
                  修改
                </button>
                <button
                  className="ml-1 text-[13px] border rounded px-2 py-1 text-red-600"
                  title="刪除書單"
                  onClick={() => handleDelete(l.id)}
                >
                  刪除
                </button>
              </div>
            ))}
            {lists.length === 0 && !loading && (
              <div className="text-[#4b2e2a] text-[14px] px-3 py-2">尚無自訂書單</div>
            )}
          </div>
        </section>
      </div>

      {/* 外框陰影 */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-[5px] border border-[#4b2e2a] shadow-[0_4px_4px_rgba(0,0,0,0.25)] pointer-events-none"
      />
    </aside>
  );
}
