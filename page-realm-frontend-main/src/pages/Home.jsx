import { useState, useMemo } from "react";
import HomePageHeader from "@/components/Header/HomePageHeader";
import ClassNavbar from "@/components/Navbar/ClassNavbar";
import BannerCarousel from "@/components/BannerCarousel";
import ClassRankSection from "@/components/Ranking/ClassRankSection";
import DateRankSection from "@/components/Ranking/DateRankSection";

// 將導覽列項目定義成「模式」：all / category / tag
const CLASS_ITEMS = [
  { key: "ALL",      label: "綜合",   mode: "all" },
  { key: "MANGA",    label: "漫畫",   mode: "category", code: "MANGA" },
  { key: "LN",       label: "輕小說", mode: "category", code: "LN" },
  { key: "LIT",      label: "文學",   mode: "category", code: "LIT" },
  { key: "PRACTICAL",label: "實用書", mode: "category", code: "PRACTICAL" },
  // 若你資料庫確有對應，可改成 mode:"category", code:"JP" 之類；暫以 tag 示範
  { key: "JPBOOK",   label: "日文書", mode: "tag", tagName: "日文書" },
  { key: "MAG",      label: "雜誌",   mode: "category", code: "MAG" },
];

export default function Home() {
  const [active, setActive] = useState(CLASS_ITEMS[0]); // 預設綜合

  // 依 active 產生 ClassRankSection 的 props
  const classRankProps = useMemo(() => {
    if (active.mode === "all") {
      return { title: `${active.label}熱門排行`, all: true, limit: 36 };
    }
    if (active.mode === "category") {
      return { title: `${active.label}熱門排行`, categoryCode: active.code, limit: 36 };
    }
    // tag 模式
    return { title: `${active.label}熱門排行`, tagName: active.tagName, limit: 36 };
  }, [active]);

  return (
    <div
      className="bg-[#ffffff] content-stretch flex flex-col items-center justify-start relative size-full"
      data-name="container"
    >
      <div aria-hidden="true" className="absolute border border-[#000000] border-solid inset-0 pointer-events-none" />
      <HomePageHeader />

      {/* 分類導覽列（可切換 active） */}
      <ClassNavbar
        items={CLASS_ITEMS}
        activeKey={active.key}
        onChange={(key) => {
          const next = CLASS_ITEMS.find((x) => x.key === key) ?? CLASS_ITEMS[0];
          setActive(next);
        }}
      />

      <BannerCarousel />

      {/* 會跟著上方選擇切換：綜合/漫畫/輕小說… */}
      <div className="mt-[20px] w-full">
        <ClassRankSection {...classRankProps} />
      </div>

      {/* 日/週/月 三合一（你前面已經改好的那支） */}
      <div className="mt-[20px] w-full">
        <DateRankSection limit={36} />
      </div>

      {/* 固定展示的標籤排行榜（可保留） */}
      <div className="mt-[20px] w-full">
        <ClassRankSection title="少年熱門排行" tagName="少年" limit={36} />
      </div>
      <div className="mt-[20px] mb-[20px] w-full">
        <ClassRankSection title="少女熱門排行" tagName="少女" limit={36} />
      </div>
    </div>
  );
}
