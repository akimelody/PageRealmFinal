// src/api/reader.js
import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true,
  timeout: 15000,
});

export const readerApi = {
  // 目錄
  getToc(bookId) {
    return http.get(`/reader/books/${bookId}/toc`).then(r => r.data);
  },

  // 讀單頁
  getPage(bookId, pageNo) {
    return http.get(`/reader/books/${bookId}/pages/${pageNo}`).then(r => r.data);
  },

  // 依目前頁向前後導頁（from: 當前頁, dir: -1/1）
  navigate(bookId, from, dir) {
    return http.get(`/reader/books/${bookId}/navigate`, { params: { from, dir } })
      .then(r => r.data);
  },

  // 章節第一頁
  firstPageOfChapter(bookId, chapterId) {
    return http.get(`/reader/books/${bookId}/chapters/${chapterId}/first-page`)
      .then(r => r.data);
  },

  // 進度
  getProgress(userId, bookId) {
    return http.get(`/reader/books/${bookId}/progress`, { params: { userId } })
      .then(r => r.data);
  },
  saveProgress(userId, bookId, pageNo) {
    return http.post(`/reader/books/${bookId}/progress`, { userId, pageNo })
      .then(r => r.data);
  },

  // 書籤
  listBookmarks(userId, bookId) {
    return http.get(`/reader/books/${bookId}/bookmarks`, { params: { userId } })
      .then(r => r.data);
  },
  addBookmark(userId, bookId, pageNo, title) {
    return http.post(`/reader/books/${bookId}/bookmarks`, { userId, pageNo, title })
      .then(r => r.data);
  },
  renameBookmark(id, title) {
    return http.put(`/reader/bookmarks/${id}`, { title }).then(r => r.data);
  },
  deleteBookmark(id) {
    return http.delete(`/reader/bookmarks/${id}`).then(r => r.data);
  },
};
