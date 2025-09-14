// src/components/Header/Searchbar/SearchInput.jsx
import React, { useState } from "react";

export default function SearchInput({ defaultValue = "", onChange, onEnter }) {
  const [kw, setKw] = useState(defaultValue);
  const handleKeyDown = (e) => { if (e.key === "Enter") onEnter?.(kw); };

  return (
    <div className="bg-white rounded-md p-1 flex-1 min-w-[200px]" data-name="SearchInput">
      <input
        type="text"
        className="h-10 w-full rounded-md bg-white border border-zinc-200 shadow-sm px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
        placeholder="搜尋書名、作者…"
        value={kw}
        onChange={(e) => { setKw(e.target.value); onChange?.(e.target.value); }}
        onKeyDown={handleKeyDown}
        aria-label="搜尋關鍵字"
      />
    </div>
  );
}
