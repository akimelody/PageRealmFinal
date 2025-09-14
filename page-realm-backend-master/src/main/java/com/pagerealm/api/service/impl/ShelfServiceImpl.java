// src/main/java/com/pagerealm/api/service/impl/ShelfServiceImpl.java
package com.pagerealm.api.service.impl;

import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.repository.ShelfRepository;
import com.pagerealm.api.service.ShelfService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class ShelfServiceImpl implements ShelfService {

    private final ShelfRepository shelfRepository;

    // 你可以在 application.properties 設定，或直接改程式常數
    @Value("${app.entitlements.owned-status:OWNED}")
    private String ownedStatusStr;

    @Value("${app.entitlements.owned-status-num:1}")
    private Integer ownedStatusNum;

    @Value("${app.entitlements.use-string-status:true}")
    private boolean useStringStatus;

    public ShelfServiceImpl(ShelfRepository shelfRepository) {
        this.shelfRepository = shelfRepository;
    }

    @Override
    public Page<BookCoverProjection> getMyOwnedCovers(Long userId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return shelfRepository.findOwnedCoversByUser(userId, "OWNED", pageable); // ← 這裡用 OWNED
    }
}
