// src/utils/coverUrl.js
export function normalizeCoverUrl(u) {
  if (!u) return "/images/DEMO.jpg";
  // 已是 http(s) → 直接用
  if (/^https?:\/\//i.test(u)) return u;
  // Windows 路徑或 file:// → 取出檔名，映射到 /images/{filename}
  if (/^file:\/\//i.test(u) || /^[A-Za-z]:[\\/]/.test(u)) {
    const filename = u.split(/[\\/]/).pop();
    return `/images/${filename || "DEMO.jpg"}`;
  }
  // 相對/純檔名 → 確保以 /images/ 開頭
  const filename = u.split(/[\\/]/).pop();
  return `/images/${filename}`;
}
