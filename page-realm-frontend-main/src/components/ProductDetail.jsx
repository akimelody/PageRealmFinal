// src/components/ProductDetail.jsx
import { useState } from "react";
import { IMG_DEMO_COVER } from "@/assets/assets";

const API_BASE = "/api";

// 取出 JWT（若有登入）
function getToken() {
  return localStorage.getItem("token");
}

// 統一 POST 呼叫（自動帶 JWT / Cookie）
async function postJson(url, data) {
  const token = getToken();
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: "include", // 匿名模式需要帶 cookie
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText} ${text || ""}`);
  }
  // 後端大多回應 DTO；若沒 body 也不影響使用
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export default function ProductDetail({ book }) {
  const cover = book?.coverUrl || IMG_DEMO_COVER;
  const dateText = book?.publishedDate
    ? new Date(book.publishedDate).toLocaleDateString("zh-TW", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "-";
  const tagsText =
    Array.isArray(book?.tags) && book.tags.length ? book.tags.join("、") : "-";

  // --- 新增：右側按鈕 loading / 提示 ---
  const [loadingCart, setLoadingCart] = useState(false);
  const [loadingWish, setLoadingWish] = useState(false);

  // 放入購物車（支援匿名 / 會員）
  const onAddCart = async () => {
    if (!book?.id) return;
    try {
      setLoadingCart(true);
      const token = getToken();
      const url = token
        ? `${API_BASE}/cart/add`
        : `${API_BASE}/cart/public/add`;
      await postJson(url, { bookId: book.id });
      // 你可在這裡改成 toast
      alert("已加入購物車");
      // 若要更新 Navbar 數量，這裡可以觸發全局狀態或再 call /api/cart/view
    } catch (e) {
      console.error(e);
      alert("加入購物車失敗");
    } finally {
      setLoadingCart(false);
    }
  };

  // 加入願望清單（支援匿名 / 會員）
  const onAddWish = async () => {
    if (!book?.id) return;
    try {
      setLoadingWish(true);
      const token = getToken();
      const url = token
        ? `${API_BASE}/wish/add`
        : `${API_BASE}/wish/public/add`;
      await postJson(url, { bookId: book.id });
      alert("已加入願望清單");
    } catch (e) {
      console.error(e);
      alert("加入願望清單失敗");
    } finally {
      setLoadingWish(false);
    }
  };

  return (
    <section className="flex flex-col md:flex-row gap-12">
      {/* 左：封面 + 評分 + 放大 */}
      <div className="border rounded-md p-4 w-fit">
        <div className="relative">
          <img
            src={cover}
            alt={book?.title || "Book Cover"}
            className="w-[250px] h-[354px] object-cover rounded border border-[#374c77]"
            onError={(e) => {
              e.currentTarget.src = IMG_DEMO_COVER;
            }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <RatingText value={book?.ratingAvg} />
          <ImageModalButton src={cover} alt={book?.title} />
        </div>
      </div>

      {/* 中：資訊 */}
      <div className="flex-1 px-3">
        <div className="border-b py-5">
          <h1 className="text-[32px] font-bold tracking-[-0.8px] text-[#4b2e2a]">
            {book?.title || "（無標題）"}
          </h1>
        </div>

        <div className="border-b py-6">
          <InfoRow label="作者 :" value={book?.authors || "-"} />
          <InfoRow label="標籤 :" value={tagsText} />
          <InfoRow label="出版社 :" value={book?.publisherName || "-"} />
          <InfoRow label="發售日 :" value={dateText} />
        </div>

        <div className="py-4">
          <div className="flex items-baseline gap-3">
            <span className="text-[24px] font-semibold text-[#4b2e2a]">
              定價 :
            </span>
            <span className="text-[32px] font-semibold text-[#ab3b3a]">
              {formatPrice(book?.price, book?.currency)}
            </span>
          </div>
          <div className="mt-2 text-[#ff873d] font-semibold">
            平均：{Number(book?.ratingAvg || 0).toFixed(1)} 分（
            {book?.ratingCount || 0} 則）
          </div>
        </div>
      </div>

      {/* 右：操作按鈕（已串好） */}
      <div className="w-full md:w-[280px] shrink-0 flex flex-col gap-3 pl-7">
        <ActionButton
          variant="primary"
          text={loadingCart ? "加入中..." : "放入購物車"}
          onClick={onAddCart}
          disabled={loadingCart}
        />
        <ActionButton
          text="立即購買"
          onClick={() => console.log("TODO buy-now", book?.id)}
        />
        <ActionButton
          text={loadingWish ? "加入中..." : "加入願望清單"}
          onClick={onAddWish}
          disabled={loadingWish}
        />
        <ActionButton
          text="線上試閱"
          onClick={() => console.log("TODO trial-read", book?.id)}
        />
        <ActionButton
          text="前往閱讀"
          onClick={() => console.log("TODO read-now", book?.id)}
        />
      </div>
    </section>
  );
}

/* ---- 小元件（內聚在這支，不另外拆） ---- */
function InfoRow({ label, value }) {
  return (
    <div className="flex gap-2.5 text-[20px] text-[#7388b3] font-semibold">
      <span>{label}</span>
      <span className="font-normal">{value}</span>
    </div>
  );
}

export function formatPrice(price, currency = "TWD") {
  const p = Number(price || 0);
  if (currency === "TWD") return `${p.toFixed(0)} 元`;
  try {
    return new Intl.NumberFormat("zh-TW", {
      style: "currency",
      currency,
    }).format(p);
  } catch {
    return `${p} ${currency || ""}`;
  }
}

function RatingText({ value }) {
  const v = Number(value ?? 0);
  return (
    <div className="text-[#ff873d] font-semibold text-[20px]">
      評分 : {isFinite(v) ? v.toFixed(1) : "0.0"} 分
    </div>
  );
}

function ImageModalButton({ src, alt = "image", buttonText = "放大" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md border border-[#c8cbd4] px-3 py-2 text-[#4b2e2a]"
      >
        <svg
          viewBox="0 0 20 20"
          className="inline-block mr-2 align-[-2px]"
          width="18"
          height="18"
        >
          <circle cx="9" cy="9" r="7" stroke="#4B2E2A" strokeWidth="2" fill="none" />
          <line x1="14.5" y1="14.5" x2="19" y2="19" stroke="#4B2E2A" strokeWidth="2" />
        </svg>
        {buttonText}
      </button>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
        >
          <img
            src={src || IMG_DEMO_COVER}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

function ActionButton({ text, variant = "ghost", onClick, disabled }) {
  const base =
    "w-full rounded-[6px] px-[30px] py-2.5 border text-[20px] font-semibold";
  const cls =
    variant === "primary"
      ? `${base} bg-[#ab3b3a] border-[#4b2e2a] text-white`
      : `${base} bg-white border-[#4b2e2a] text-[#4b2e2a]`;
  return (
    <button className={cls} onClick={onClick} type="button" disabled={disabled}>
      {text}
    </button>
  );
}
