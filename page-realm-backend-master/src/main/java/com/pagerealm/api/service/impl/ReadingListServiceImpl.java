// src/main/java/com/pagerealm/api/service/impl/ReadingListServiceImpl.java
package com.pagerealm.api.service.impl;

import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.model.ReadingList;
import com.pagerealm.api.model.ReadingListItem;
import com.pagerealm.api.model.ReadingListItemId;
import com.pagerealm.api.repository.ReadingListItemRepository;
import com.pagerealm.api.repository.ReadingListRepository;
import com.pagerealm.api.service.ReadingListService;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ReadingListServiceImpl implements ReadingListService {

    private final ReadingListRepository listRepo;
    private final ReadingListItemRepository itemRepo;

    public ReadingListServiceImpl(ReadingListRepository listRepo, ReadingListItemRepository itemRepo) {
        this.listRepo = listRepo;
        this.itemRepo = itemRepo;
    }

    @Override
    public ReadingList createList(Long userId, String name, boolean isDefault) {
        // 檢查同 user 是否重名
        listRepo.findByUserIdAndName(userId, name).ifPresent(x -> {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "List name already exists for this user.");
        });
        ReadingList list = new ReadingList(userId, name, isDefault);
        return listRepo.save(list);
    }

    @Override
    public List<ReadingList> listMyLists(Long userId) {
        return listRepo.findByUserIdOrderByUpdatedAtDesc(userId);
    }

    @Override
    @Transactional
    public void addBook(Long listId, Long bookId) {
        ReadingListItemId id = new ReadingListItemId(listId, bookId);
        if (!itemRepo.existsById(id)) {
            itemRepo.save(new ReadingListItem(listId, bookId));
        }
    }

    @Override
    @Transactional
    public void removeBook(Long listId, Long bookId) {
        ReadingListItemId id = new ReadingListItemId(listId, bookId);
        itemRepo.deleteById(id);
    }

    @Override
    @Transactional
    public ReadingList createOrGetAndAdd(Long userId, String listName, Long bookId) {
        ReadingList list = listRepo.findByUserIdAndName(userId, listName)
                .orElseGet(() -> listRepo.save(new ReadingList(userId, listName, false)));
        addBook(list.getId(), bookId);
        return list;
    }

    @Override
    public Page<BookCoverProjection> getListItems(Long listId, int page, int size) {
        return itemRepo.findCoversByListId(listId, PageRequest.of(page, size));
    }

    // === 新增實作 ===
    @Override
    public ReadingList getByIdOrThrow(Long listId) {
        return listRepo.findById(listId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Reading list not found"));
    }

    @Override
    @Transactional
    public ReadingList rename(Long listId, String newName, Long requestUserId) {
        ReadingList list = getByIdOrThrow(listId);
        
        // 權限檢查在 Service 層
        if (!list.getUserId().equals(requestUserId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cannot modify others' lists");
        }
        
        // 同 user 不可重名
        listRepo.findByUserIdAndName(list.getUserId(), newName).ifPresent(existing -> {
            if (!existing.getId().equals(listId)) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "List name already exists for this user.");
            }
        });
        list.setName(newName);   // 你的 Entity 有 @PreUpdate / 或 DB 有 ON UPDATE，updated_at 會刷新
        return listRepo.save(list);
    }

    @Override
    @Transactional
    public void deleteList(Long listId, Long requestUserId) {
    	ReadingList list = getByIdOrThrow(listId);
    	
        // 權限檢查
        if (!list.getUserId().equals(requestUserId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cannot delete others' lists");
        }
    	
        // 若不存在，直接 404（可選）
        if (!listRepo.existsById(listId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Reading list not found");
        }
        listRepo.deleteById(listId);
        // DB 外鍵已設定 ON DELETE CASCADE，items 會自動刪除
    }

}
