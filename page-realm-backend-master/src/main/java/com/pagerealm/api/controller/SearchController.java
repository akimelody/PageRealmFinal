// src/main/java/com/pagerealm/api/controller/SearchController.java
package com.pagerealm.api.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import com.pagerealm.api.dto.BookCardProjection;
import com.pagerealm.api.service.SearchService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class SearchController {

    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    /**
     * 搜尋 API
     * @param q         關鍵字（可空，模糊查書名/作者）
     * @param category  類別代碼（例: LN/MANGA/LIT/MAG/PRACTICAL；空表示全部）
     * @param page      第幾頁（0 起算）；前端若用 1 起算，請在呼叫前 -1
     * @param size      每頁幾筆，預設 21（本需求固定 21）
     */
    @GetMapping("/search")
    public Page<BookCardProjection> search(
            @RequestParam(name = "q", required = false) String q,
            @RequestParam(name = "category", required = false) String category,
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "21") int size
    ) {
        return searchService.search(category, q, page, size);
    }
}
