import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import HomePageHeader from "@/components/Header/HomePageHeader";
import ClassNavbar from "@/components/Navbar/ClassNavbar";
import ProductDetail from "@/components/ProductDetail";
import Reviews from "@/components/Reviews";
import api from "@/api/client"; // ← 改用你的 axios instance

/** 自訂 hook：集中處理 book 與 reviews，改為 axios 版 */
function useBookWithReviews(bookId) {
  const [state, setState] = useState({
    book: null,
    reviews: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!bookId) {
      setState({
        book: null,
        reviews: [],
        loading: false,
        error: new Error("缺少路由參數 bookId"),
      });
      return;
    }

    const ac = new AbortController();
    const timeoutId = setTimeout(() => {
      ac.abort();
      setState({
        book: null,
        reviews: [],
        loading: false,
        error: new Error("請求逾時：後端未啟動、CORS、或路徑不正確"),
      });
    }, 8000);

    (async () => {
      try {
        setState((s) => ({ ...s, loading: true, error: null }));

        // 1) 書本詳情（fetch → axios）
        const bookResp = await api.get(`/api/books/${bookId}`, {
          signal: ac.signal,
        });
        const book = bookResp.data;

        // 2) 評論（fetch → axios；後端回 pageable 就抓 content，否則抓陣列）
        let reviews = [];
        try {
          const r = await api.get(`/api/books/${bookId}/reviews`, {
            signal: ac.signal,
          });
          const payload = r.data;
          reviews = Array.isArray(payload) ? payload : payload?.content ?? [];
          if (!Array.isArray(reviews)) reviews = [];
        } catch {
          reviews = [];
        }

        setState({ book, reviews, loading: false, error: null });
      } catch (e) {
        // axios Abort 的錯誤名稱不同，避免把取消當成錯誤
        if (e.name !== "CanceledError" && e.message !== "canceled") {
          setState({ book: null, reviews: [], loading: false, error: e });
        }
      } finally {
        clearTimeout(timeoutId);
      }
    })();

    return () => {
      clearTimeout(timeoutId);
      ac.abort();
    };
  }, [bookId]);

  return state;
}

export default function ProductPage() {
  // 路由應為 /products/:bookId（大小寫需一致）
  const { bookId } = useParams();
  const { book, reviews, loading, error } = useBookWithReviews(bookId);

  if (loading) return <div className="p-6">載入中…</div>;

  if (error) {
    return (
      <div className="bg-white min-h-screen">
        <HomePageHeader />
        <ClassNavbar />
        <main className="mx-auto max-w-6xl p-6">
          <div className="py-6 text-red-600 whitespace-pre-wrap">
            載入失敗：{String(error.message)}
          </div>
          <div className="text-[#4b2e2a] text-sm">
            檢查：
            <ol className="list-disc pl-6">
              <li>
                App.jsx 路由是否為 <code>/products/:bookId</code>（大小寫需一致）。
              </li>
              <li>
                .env 是否有 <code>VITE_API_URL</code>（如{" "}
                <code>http://localhost:8080</code>），異動後需重啟 dev 伺服器。
              </li>
              <li>
                後端是否提供 <code>GET /api/books/{bookId}</code> 與{" "}
                <code>GET /api/books/{bookId}/reviews</code> 並回 JSON。
              </li>
            </ol>
          </div>
        </main>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="bg白 min-h-screen">
        <HomePageHeader />
        <ClassNavbar />
        <main className="mx-auto max-w-6xl p-6">
          <div className="py-20 text-[#4b2e2a] text-xl text-center">
            找不到這本書（bookId={bookId})　{" "}
            <Link to="/" className="text-[#374c77] underline">
              回首頁
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <HomePageHeader />
      <ClassNavbar />
      <main className="mx-auto max-w-6xl p-6">
        <div className="relative rounded-[6px]" data-name="ProductForm">
          <div className="box-border content-stretch flex flex-col gap-8 items-start justify-start overflow-clip p-[30px] relative">
            <ProductDetail book={book} />
            <div className="w-full">
              <Reviews items={reviews} />
            </div>
          </div>
          <div
            aria-hidden
            className="absolute border border-[#4b2e2a] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
          />
        </div>
      </main>
    </div>
  );
}
