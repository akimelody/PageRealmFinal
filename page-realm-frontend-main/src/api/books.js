import api from './client';

export async function getBookDetail(bookId) {
  const { data } = await api.get(`/books/${bookId}`);
  return data;
}
