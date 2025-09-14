// src/main/java/com/pagerealm/api/service/ReadingListService.java
package com.pagerealm.api.service;

import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.model.ReadingList;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ReadingListService {
    ReadingList createList(Long userId, String name, boolean isDefault);
    List<ReadingList> listMyLists(Long userId);
    void addBook(Long listId, Long bookId);
    void removeBook(Long listId, Long bookId);
    ReadingList createOrGetAndAdd(Long userId, String listName, Long bookId);
    Page<BookCoverProjection> getListItems(Long listId, int page, int size);
    
    ReadingList getByIdOrThrow(Long listId);     // 供內部使用，取不到就拋 404
    ReadingList rename(Long listId, String newName, Long requestUserId);// 重新命名（檢重名）
    void deleteList(Long listId, Long requestUserId);// 刪除（DB 會 cascade 刪 items
}
