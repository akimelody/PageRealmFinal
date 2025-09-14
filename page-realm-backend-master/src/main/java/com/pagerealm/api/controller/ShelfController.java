// src/main/java/com/pagerealm/api/controller/ShelfController.java
package com.pagerealm.api.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.service.ShelfService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/shelf")
public class ShelfController {

    private final ShelfService shelfService;

    public ShelfController(ShelfService shelfService) {
        this.shelfService = shelfService;
    }

    /** 取得我的已購買書籍（封面卡片資料），預設每頁20 */
    @GetMapping
    public Page<BookCoverProjection> myShelf(
            @RequestParam Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return shelfService.getMyOwnedCovers(userId, page, size);
    }
}
