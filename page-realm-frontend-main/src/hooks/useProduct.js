import { useEffect, useMemo, useState } from "react";

export function useProduct(bookId, pageSize = 10) {
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockBook = useMemo(() => ({
    id: Number(bookId),
    title: "（暫無資料）",
    authors: "",
    publisherName: "",
    publishedDate: null,
    price: 0,
    currency: "TWD",
    coverUrl: "/images/DEMO.jpg",
    ratingAvg: 0,
    ratingCount: 0,
    tags: [],
  }), [bookId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const bRes = await fetch(`/api/books/${bookId}`);
        const rRes = await fetch(`/api/books/${bookId}/reviews?size=${pageSize}`);
        const bJson = bRes.ok ? await bRes.json() : mockBook;
        const rJson = rRes.ok ? await rRes.json() : [];
        if (!cancelled) {
          setBook(bJson || mockBook);
          setReviews(Array.isArray(rJson) ? rJson : []);
        }
      } catch {
        if (!cancelled) {
          setBook(mockBook);
          setReviews([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [bookId, pageSize, mockBook]);

  return { book, reviews, loading };
}

export function formatPrice(price, currency = "TWD") {
  if (currency === "TWD") return `${Number(price || 0).toFixed(0)} 元`;
  try {
    return new Intl.NumberFormat("zh-TW", { style: "currency", currency }).format(price || 0);
  } catch {
    return `${price || 0} ${currency}`;
  }
}
