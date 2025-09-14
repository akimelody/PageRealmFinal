// src/components/Header/Searchbar/SearchDropdown.jsx
// 保留外觀，只把原本文字改成 <select>，讓它真的能選類別
import React from "react";

const OPTIONS = [
  { value: "", label: "全部" },
  { value: "LN", label: "輕小說" },
  { value: "MANGA", label: "漫畫" },
  { value: "LIT", label: "文學" },
  { value: "MAG", label: "雜誌" },
  { value: "PRACTICAL", label: "實用書" },
];

export default function SearchDropdown({ value, onChange }) {
  return (
    <div
      className="box-border content-stretch flex gap-5 items-center justify-end overflow-clip pl-5 pr-2.5 py-0 relative shrink-0"
      data-name="SearchDropdown"
    >
      <div className="flex flex-col font-['Inter:Semi_Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#4b2e2a] text-[24px] text-center tracking-[-0.6px]">
        <label className="sr-only">搜尋類別</label>
        <select
          className="bg-transparent outline-none"
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
          aria-label="搜尋類別"
        >
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* 右側箭頭圖示（維持你的位置與大小） */}
      <div
        className="relative shrink-0 size-6"
        data-name="SearchDropdownIconWrapper"
        aria-hidden="true"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M6 9L12 15L18 9"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}
