// src/main/java/com/pagerealm/api/controller/ReadingListController.java
package com.pagerealm.api.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.model.ReadingList;
import com.pagerealm.api.service.ReadingListService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reading-lists")
public class ReadingListController {

    private final ReadingListService service;

    public ReadingListController(ReadingListService service) {
        this.service = service;
    }

    // === 既有 ===
    @PostMapping
    public ReadingList create(@RequestBody CreateListBody body) {
        return service.createList(body.userId, body.name, body.isDefault);
    }

    @GetMapping
    public List<ReadingList> myLists(@RequestParam Long userId) {
        return service.listMyLists(userId);
    }

    @PostMapping("/{listId}/items")
    public void addItem(@PathVariable Long listId, @RequestBody AddItemBody body) {
        service.addBook(listId, body.bookId);
    }

    @DeleteMapping("/{listId}/items/{bookId}")
    public void removeItem(@PathVariable Long listId, @PathVariable Long bookId) {
        service.removeBook(listId, bookId);
    }

    @PostMapping("/add-by-name")
    public ReadingList addByName(@RequestBody AddByNameBody body) {
        return service.createOrGetAndAdd(body.userId, body.listName, body.bookId);
    }

    @GetMapping("/{listId}/items")
    public Page<BookCoverProjection> listItems(
            @PathVariable Long listId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return service.getListItems(listId, page, size);
    }

    // === 新增：重新命名書單 ===
    @PatchMapping("/{listId}")
    public ReadingList rename(@PathVariable Long listId,
                              @RequestBody Map<String, String> body,
                              @RequestParam Long userId) {
        String name = body.get("name");
        return service.rename(listId, name, userId);
    }

    // === 新增：刪除書單 ===
    @DeleteMapping("/{listId}")
    public void delete(@PathVariable Long listId,
                       @RequestParam Long userId) {
        service.deleteList(listId, userId);
    }

    // === Request DTOs ===
    public static class CreateListBody {
        public Long userId;
        public String name;
        public boolean isDefault = false;
    }
    public static class AddItemBody {
        public Long bookId;
    }
    public static class AddByNameBody {
        public Long userId;
        public String listName;
        public Long bookId;
    }
}
