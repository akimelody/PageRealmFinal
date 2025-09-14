// src/main/java/com/pagerealm/api/service/SearchService.java
package com.pagerealm.api.service;

import com.pagerealm.api.dto.BookCardProjection;
import com.pagerealm.api.repository.SearchRepository;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class SearchService {

    private final SearchRepository searchRepository;

    public SearchService(SearchRepository searchRepository) {
        this.searchRepository = searchRepository;
    }

    public Page<BookCardProjection> search(String categoryCode, String keyword, int page, int size) {
        // 後端保底：每頁至少 21，本需求固定 21 也 OK
        int pageSize = (size <= 0) ? 21 : size;
        int pageIndex = Math.max(page, 0);
        Pageable pageable = PageRequest.of(pageIndex, pageSize);

        // 修剪空白
        String cat = (categoryCode == null) ? null : categoryCode.trim();
        String q = (keyword == null) ? null : keyword.trim();

        return searchRepository.search(cat, q, pageable);
    }
}
