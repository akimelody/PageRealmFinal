// src/mocks/mockBooks.js
export const MOCK_BOOKS = [
  { id: 1, title: "惡役令嬢の中の人", authors: "白梅ナズナ、まきぶろ", publisher: "KADOKAWA", price: 180, rating: 4.3, coverUrl: "/images/cover-placeholder.png" },
  { id: 2, title: "転生賢者の異世界生活", authors: "彗星", publisher: "講談社", price: 220, rating: 4.6, coverUrl: "/images/cover-placeholder.png" },
  { id: 3, title: "時光之輪", authors: "Robert Jordan", publisher: "Tor", price: 199, rating: 4.1, coverUrl: "/images/cover-placeholder.png" },
  { id: 4, title: "三體", authors: "劉慈欣", publisher: "重慶出版社", price: 250, rating: 4.8, coverUrl: "/images/cover-placeholder.png" },
  { id: 5, title: "海邊的卡夫卡", authors: "村上春樹", publisher: "新經典", price: 210, rating: 4.2, coverUrl: "/images/cover-placeholder.png" },
  { id: 6, title: "進撃の巨人", authors: "諫山創", publisher: "講談社", price: 180, rating: 4.7, coverUrl: "/images/cover-placeholder.png" },
  { id: 7, title: "陰陽師", authors: "夢枕獏", publisher: "文藝春秋", price: 175, rating: 4.0, coverUrl: "/images/cover-placeholder.png" },
  { id: 8, title: "百年孤寂", authors: "馬奎斯", publisher: "南海出版公司", price: 199, rating: 4.5, coverUrl: "/images/cover-placeholder.png" },
];

export function getBookById(id) {
  return MOCK_BOOKS.find(b => String(b.id) === String(id));
}

export function searchBooks(q = "", category = "") {
  const k = q.trim().toLowerCase();
  let list = [...MOCK_BOOKS];
  // 之後可用 category 過濾；現在先保留參數
  if (k) {
    list = list.filter(b =>
      (b.title?.toLowerCase().includes(k)) ||
      (b.authors?.toLowerCase().includes(k))
    );
  }
  return list;
}
