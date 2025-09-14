// src/api/shelf.js
import api from './client';

/** 以 demo user（或呼叫端傳進來）取得「我的書櫃」封面清單 */
export async function fetchShelf({ userId, page = 0, size = 20, categoryCode = "", q = "" }) {
  const params = { userId, page, size };
  if (categoryCode) params.category = categoryCode;
  if (q) params.q = q;
  const { data } = await api.get('/api/shelf', { params });
  return data; // Spring Page JSON
}
