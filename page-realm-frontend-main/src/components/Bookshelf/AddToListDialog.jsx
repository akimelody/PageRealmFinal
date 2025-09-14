// src/components/Bookshelf/AddToListDialog.jsx
import { useEffect, useState } from "react";
import Modal from "@/components/common/Modal";
import { getMyLists, addToList, createOrGetAndAdd } from "@/api/readingLists";

export default function AddToListDialog({ open, onClose, userId, bookId }) {
  const [lists, setLists] = useState([]);
  const [selected, setSelected] = useState("");
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadingLists, setLoadingLists] = useState(false);

  // 開啟時載入清單、並重置內部狀態
  useEffect(() => {
    if (!open) return;
    setSelected("");
    setCreating(false);
    setNewName("");
    (async () => {
      setLoadingLists(true);
      try {
        const data = await getMyLists(userId);
        setLists(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
        setLists([]);
      } finally {
        setLoadingLists(false);
      }
    })();
  }, [open, userId]);

  async function handleConfirm() {
    if (submitting) return;
    try {
      setSubmitting(true);
      if (creating) {
        const name = newName.trim();
        if (!name) return;
        // 依照你目前的簽章：createOrGetAndAdd(userId, listName, bookId)
        await createOrGetAndAdd(userId, name, bookId);
        onClose?.(true);
      } else {
        if (!selected) return;
        await addToList(selected, bookId);
        onClose?.(true);
      }
    } catch (e) {
      console.error(e);
      alert("加入書單失敗，請稍後再試");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={() => onClose?.(false)}>
      <h2 className="mb-4 text-xl font-bold text-[#4b2e2a]">加入書單</h2>

      <div className="flex items-center gap-4">
        {!creating ? (
          <>
            <select
              className="rounded border px-3 py-2 min-w-64"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              disabled={loadingLists || submitting}
            >
              <option value="">{loadingLists ? "載入中…" : "請選擇現有書單"}</option>
              {lists.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
            <button
              className="rounded border px-3 py-2"
              title="新增書單"
              onClick={() => setCreating(true)}
              disabled={submitting}
            >
              ＋ 新增
            </button>
          </>
        ) : (
          <>
            <input
              className="rounded border px-3 py-2 min-w-64"
              placeholder="輸入新書單名稱"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              disabled={submitting}
            />
            <button
              className="rounded border px-3 py-2"
              onClick={handleConfirm}
              disabled={submitting || !newName.trim()}
            >
              {submitting ? "處理中…" : "建立並加入"}
            </button>
            <button
              className="rounded px-3 py-2"
              onClick={() => {
                setCreating(false);
                setNewName("");
              }}
              disabled={submitting}
            >
              取消
            </button>
          </>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        {!creating && (
          <button
            className="rounded border px-4 py-2"
            onClick={handleConfirm}
            disabled={submitting || !selected}
          >
            {submitting ? "加入中…" : "加入"}
          </button>
        )}
        <button className="rounded px-4 py-2" onClick={() => onClose?.(false)} disabled={submitting}>
          關閉
        </button>
      </div>
    </Modal>
  );
}
