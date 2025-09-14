import { useState } from "react";

export default function BookshelfSearchBar({ onSubmit }) {
  const [category, setCategory] = useState(""); // LN / MANGA / ...
  const [q, setQ] = useState("");

  return (
    <div className="bg-[#fffdfb] relative rounded-[4px] w-full" data-name="BookshelfSearchBar">
      <div className="flex items-end relative w-full">
        <div className="box-border flex items-end justify-between px-5 py-4 w-full">
          {/* 左：類別 */}
          <div className="flex items-center gap-3">
            <label className="text-[#4b2e2a] text-[18px]">類別</label>
            <select
              className="rounded border border-[#374c77] px-3 py-1 text-[#4b2e2a]"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">全部</option>
              <option value="LN">輕小說</option>
              <option value="MANGA">漫畫</option>
              <option value="LIT">文學</option>
              <option value="MAG">雜誌</option>
              <option value="PRACTICAL">實用書</option>
            </select>
          </div>
          {/* 右：關鍵字 */}
          <div className="flex items-center gap-3 w-[530px]">
            <input
              className="grow rounded border border-[#374c77] px-3 py-2"
              placeholder="想 找 什 麼 書 ?"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e)=>{ if(e.key==='Enter') onSubmit?.({category, q});}}
            />
            <button
              className="rounded bg-white px-4 py-2 border border-[#374c77]"
              onClick={() => onSubmit?.({ category, q })}
            >
              搜尋
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[4px] border-2 border-[#c8cbd4]" />
    </div>
  );
}
