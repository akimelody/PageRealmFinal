// src/components/Ranking/parts/RankNavButtons.jsx
import React from "react";

export function BtnL({ onClick, title = "上一頁" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className="inline-flex items-center justify-center h-[30px] w-8 rounded-lg bg-white/0 hover:bg-white/20 transition"
      data-name="ClassRankBtnL"
    >
      <svg className="block size-full" viewBox="0 0 32 30" fill="none">
        <g>
          <rect fill="white" height="30" rx="8" width="32" />
          <path d="M19 21L13 15L19 9" stroke="#4B2E2A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        </g>
      </svg>
    </button>
  );
}

export function BtnR({ onClick, title = "下一頁" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className="inline-flex items-center justify-center h-[30px] w-8 rounded-lg bg-white/0 hover:bg-white/20 transition"
      data-name="ClassRankBtnR"
    >
      <svg className="block size-full" viewBox="0 0 32 30" fill="none">
        <g>
          <rect fill="white" height="30" rx="8" width="32" />
          <path d="M13 21L19 15L13 9" stroke="#4B2E2A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        </g>
      </svg>
    </button>
  );
}

export function More({ onClick, title = "more" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className="inline-flex items-center justify-center h-[30px] px-3 rounded-lg bg-white/0 hover:bg-white/20 transition"
      data-name="MoreBtn"
    >
      <span className="text-[#4b2e2a] text-[16px] font-semibold leading-none">more</span>
    </button>
  );
}

export default function RankNavButtons({ onPrev, onNext, onMore }) {
  return (
    <div className="flex items-center gap-[30px] rounded-xl bg-white px-2.5 py-1" data-name="ClassRankBtnG">
      <BtnL onClick={onPrev} />
      <BtnR onClick={onNext} />
      <More onClick={onMore} />
    </div>
  );
}
