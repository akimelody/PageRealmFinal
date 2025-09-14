// src/main/java/com/pagerealm/api/service/ShelfService.java
package com.pagerealm.api.service;

import com.pagerealm.api.dto.BookCoverProjection;
import org.springframework.data.domain.Page;

public interface ShelfService {
    Page<BookCoverProjection> getMyOwnedCovers(Long userId, int page, int size);
}
