package com.pagerealm.api.service;

import com.pagerealm.api.dto.BookCardProjection;
import com.pagerealm.api.repository.RankRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RankService {

    private final RankRepository repo;

    public RankService(RankRepository repo) {
        this.repo = repo;
    }

    private Pageable page(int page, int limit) {
        if (page < 0) page = 0;
        if (limit <= 0) limit = 12;
        if (limit > 100) limit = 100;
        return PageRequest.of(page, limit);
    }

    /** 依標籤 */
    public List<BookCardProjection> topByTag(String tagName, int limit, int page) {
        return repo.findTopByTagName(tagName, page(page, limit));
    }

    /** 依主類別 */
    public List<BookCardProjection> topByCategory(String categoryCode, int limit, int page) {
        return repo.findTopByCategoryCode(categoryCode, page(page, limit));
    }

    /** 日/週/月榜（簡易版：以出版日做時間窗篩選並依 rating_avg、published_date 排序） */
    public List<BookCardProjection> topByRange(String range, int limit, int page) {
        LocalDate since = switch (range == null ? "" : range.toLowerCase()) {
            case "day", "daily", "d"     -> LocalDate.now().minusDays(1);   // 近 1 天
            case "week", "weekly", "w"   -> LocalDate.now().minusDays(7);   // 近 7 天
            case "month", "monthly", "m" -> LocalDate.now().minusDays(30);  // 近 30 天
            default -> null; // 沒帶或無法辨識就不過濾日期（全期間）
        };
        return repo.findTopBySinceDate(since, page(page, limit));
    }
    
    public java.util.List<com.pagerealm.api.dto.BookCardProjection> topAll(int limit, int page) {
        return repo.findTopAll(page(page, limit));
    }

    
    
}
