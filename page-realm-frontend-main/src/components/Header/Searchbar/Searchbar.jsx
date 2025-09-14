// src/components/Header/Searchbar/Searchbar.jsx
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import SearchDropdown from "./SearchDropdown";
import SearchInput from "./SearchInput";
import SearchBtn from "./SearchBtn";

export default function Searchbar() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  // 從當前網址帶入預設值（保持體驗一致）
  const [category, setCategory] = useState(params.get("category") || "");
  const [keyword, setKeyword] = useState(params.get("q") || "");

  const doSubmit = () => {
    const next = new URLSearchParams();
    if (category) next.set("category", category);
    if (keyword.trim()) next.set("q", keyword.trim());
    navigate(`/search?${next.toString()}`);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    doSubmit();
  };

  return (
    <form
      onSubmit={onSubmit}
      className="basis-0 grow h-full min-h-px min-w-px relative rounded-2xl shrink-0"
      data-name="Searchbar"
    >
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex items-center justify-center px-2.5 py-0 relative size-full">
          {/* 類別下拉 */}
          <SearchDropdown value={category} onChange={setCategory} />

          {/* 關鍵字輸入（Enter 也會提交） */}
          <SearchInput
            defaultValue={keyword}
            onChange={setKeyword}
            onEnter={doSubmit}
          />

          {/* 搜尋按鈕（submit） */}
          <SearchBtn type="submit" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#4b2e2a] border-solid inset-0 pointer-events-none rounded-2xl"
      />
    </form>
  );
}
