// src/api/readingLists.js
import api from './client';

// 取得我的書單列表
export async function getMyLists(userId) {
  const { data } = await api.get('/api/reading-lists', { params: { userId } });
  return data;
}

// 建立書單
export async function createList(name, isPublic = false, userId) {
  const { data } = await api.post('/api/reading-lists', { userId, name, isDefault: false });
  return data;
}

// 重新命名
export async function renameList(listId, newName, userId) {
  const { data } = await api.patch(`/api/reading-lists/${listId}`, { name: newName }, { params: { userId } });
  return data;
}

// 刪除書單
export async function deleteList(listId, userId) {
  await api.delete(`/api/reading-lists/${listId}`, { params: { userId } });
}

// 加入一本書到書單
export async function addToList(listId, bookId) {
  await api.post(`/api/reading-lists/${listId}/items`, { bookId });
}

// 從書單移除一本書
export async function removeFromList(listId, bookId) {
  await api.delete(`/api/reading-lists/${listId}/items/${bookId}`);
}

// 讀取書單內容（分頁）
export async function getListItems(listId, page = 0, size = 20) {
  const { data } = await api.get(`/api/reading-lists/${listId}/items`, { params: { page, size } });
  return data;
}

// 以名稱取得或建立書單，然後加入一本書（供「加入書單」彈窗使用）
export async function createOrGetAndAdd(listName, bookId, userId, isPublic = false) {
  const lists = await getMyLists(userId);
  let target = lists?.find?.(l => (l.name ?? '').trim() === String(listName).trim());
  if (!target) target = await createList(listName, isPublic, userId);
  await addToList(target.id ?? target.listId, bookId);
  return target;
}
