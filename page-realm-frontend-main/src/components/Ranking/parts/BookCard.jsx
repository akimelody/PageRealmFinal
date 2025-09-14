// src/components/Ranking/parts/BookCard.jsx
const FALLBACK_COVER = "/images/cover-placeholder.png";

/*  - 將 DB 的 coverUrl 轉成瀏覽器可用的 URL（更強化的清洗）
 *  - 支援 http(s) 與 / 開頭的相對路徑
 *  - 將 Windows 路徑 (含反斜線) 轉為 web 路徑
 *  - 若含有 /public/，自動裁出 /public 之後的相對路徑
 */

function resolveCoverUrl(raw) {
  if (!raw) return FALLBACK_COVER;

  // 1) 轉字串 + 去掉前後空白/控制字元/多餘引號
  let s = String(raw)
    .trim()
    .replace(/[\r\n\t]/g, "")
    .replace(/^["']|["']$/g, "");

  // 2) http(s) 或以 / 開頭：直接使用
  if (/^https?:\/\//i.test(s) || s.startsWith("/")) return s;

  // 3) Windows 路徑 -> 網址路徑；若含 /public/，裁出之後的相對路徑
  s = s.replaceAll("\\", "/");
  const idxPublic = s.toLowerCase().indexOf("/public/");
  if (idxPublic >= 0) {
    s = s.slice(idxPublic + "/public".length); // 變成 /images/DEMO01.png
  }

  // 4) 統一補上開頭斜線（確保是站點根目錄相對）
  if (!s.startsWith("/")) s = "/" + s;

  // 5) 確認副檔名合理；不合理就用預設圖
  if (!/\.(png|jpe?g|webp|gif|avif|svg)$/i.test(s)) {
    return FALLBACK_COVER;
  }

  return s;
}


import { Link } from "react-router-dom";

function BookCover({ coverUrl, alt, href, to, bookId, size = 150 }) {
  const src = resolveCoverUrl(coverUrl);
  const width = size;
  const height = Math.round(size * 1.5); // 150x225 的等比

  const Img = (
    <div
      className="relative shrink-0"
      data-name="BookCover"
      style={{ width }}
    >
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative">
        <div
          className="bg-[#f5f5f5] overflow-hidden rounded-[3px]"
          style={{ width, height }}
        >
          <img
            src={src}
            alt={alt || "Book Cover"}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => {
              if (!e.currentTarget.dataset.fbk) {
                e.currentTarget.dataset.fbk = "1";
                e.currentTarget.src = FALLBACK_COVER;
              }
            }}
          />
        </div>
      </div>
      {/* 外框 */}
      <div
        aria-hidden="true"
        className="absolute border border-[#374c77] border-solid inset-0 pointer-events-none rounded-[3px]"
      />
    </div>
  );

  // 優先使用 props.to，其次自動由 bookId 生成 /products/:bookId
  const finalTo = to ?? (bookId != null ? `/products/${bookId}` : undefined);

  if (finalTo) {
    // SPA 內部導頁：用 Link，不會整頁重載
    return (
      <Link to={finalTo} aria-label={alt || "Book Cover"}>
        {Img}
      </Link>
    );
  }

  if (href) {
    // 外連或你特別指定用 <a> 的情境
    return (
      <a href={href} aria-label={alt || "Book Cover"} rel="noopener">
        {Img}
      </a>
    );
  }

  return Img;
}


function BookPrice({ price }) {
  const n = Number(price);
  const formatted = Number.isFinite(n) ? n.toLocaleString("zh-TW") : price ?? "-";
  return (
    <div className="relative shrink-0 w-full" data-name="BookPriceWrapper">
      <div className="flex flex-row items-center justify-end overflow-clip relative size-full">
        <div className="box-border content-stretch flex font-bold gap-2.5 items-center justify-end leading-[0] not-italic px-2.5 py-0 relative text-[14px] text-nowrap text-right tracking-[-0.35px] w-full">
          <div className="flex flex-col font-['Inter:Bold',_sans-serif] justify-center relative shrink-0 text-[#ab3b3a]">
            <p className="leading-[1.1] text-nowrap whitespace-pre">{formatted}</p>
          </div>
          <div className="flex flex-col font-['Inter:Bold',_'Noto_Sans_JP:Bold',_sans-serif] justify-center relative shrink-0 text-[#4b2e2a]">
            <p className="leading-[1.1] text-nowrap whitespace-pre">元</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookCard({ book }) {
  // 統一從 book 物件取值
  const {
    title = "—",
    authors = "—",
    price = 0,
    coverUrl,
    href = "#",
  } = book ?? {};

  return (
    <div
      className="bg-[#fffdfb] box-border content-stretch flex flex-col items-start justify-start overflow-clip p-[10px] relative rounded shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0"
      data-name="BookInfoCard"
    >
      {/* <BookCover coverUrl={coverUrl} alt={title} href={href} /> */}
      <BookCover coverUrl={book.coverUrl} alt={book.title} bookId={book.id} />


      <div
        className="bg-[#ffffff] box-border content-stretch flex flex-col gap-3 items-center justify-center overflow-clip px-0 py-2.5 relative rounded-[3px] shrink-0 w-full"
        data-name="BookInfo"
      >
        <div className="flex flex-col font-['Inter:Semi_Bold',_'Noto_Sans_JP:Bold',_sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#4b2e2a] text-[14px] text-center tracking-[-0.35px] w-full">
          <h3 className="block leading-[1.1] line-clamp-2">{title}</h3>
        </div>

        <a
          className="flex flex-col font-['Inter:Medium',_'Noto_Sans_JP:Regular',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b2e2a] text-[14px] text-center tracking-[-0.35px] w-full"
          href={href}
        >
          <p className="cursor-pointer leading-[1.1] line-clamp-1">{authors}</p>
        </a>

        <BookPrice price={price} />
      </div>
    </div>
  );
}
