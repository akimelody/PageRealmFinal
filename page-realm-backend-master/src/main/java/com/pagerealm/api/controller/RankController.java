package com.pagerealm.api.controller;

import com.pagerealm.api.dto.BookCardProjection;
import com.pagerealm.api.service.RankService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ranks")
public class RankController {

    private final RankService svc;

    public RankController(RankService svc) {
        this.svc = svc;
    }

    /** 依標籤（tagName = 中文可）：
     *  GET /api/ranks/by-tag?name=少年&limit=12&page=0
     */
    @GetMapping("/by-tag")
    public List<BookCardProjection> byTag(
            @RequestParam("name") String tagName,
            @RequestParam(defaultValue = "12") int limit,
            @RequestParam(defaultValue = "0") int page
    ) {
        return svc.topByTag(tagName, limit, page);
    }

    /** 依主類別（categories.code）：
     *  GET /api/ranks/by-category?code=LN&limit=12&page=0
     */
    @GetMapping("/by-category")
    public List<BookCardProjection> byCategory(
            @RequestParam("code") String code,
            @RequestParam(defaultValue = "12") int limit,
            @RequestParam(defaultValue = "0") int page
    ) {
        return svc.topByCategory(code, limit, page);
    }

    /** 日/週/月榜（range=day|week|month；簡易版用出版日做時間窗）：
     *  GET /api/ranks/by-date?range=week&limit=12&page=0
     */
    @GetMapping("/by-date")
    public List<BookCardProjection> byDate(
            @RequestParam(defaultValue = "week") String range,
            @RequestParam(defaultValue = "12") int limit,
            @RequestParam(defaultValue = "0") int page
    ) {
        return svc.topByRange(range, limit, page);
    }
    
    @GetMapping("/all")
    public java.util.List<com.pagerealm.api.dto.BookCardProjection> all(
            @RequestParam(defaultValue = "12") int limit,
            @RequestParam(defaultValue = "0") int page
    ) {
        return svc.topAll(limit, page);
    }
}
