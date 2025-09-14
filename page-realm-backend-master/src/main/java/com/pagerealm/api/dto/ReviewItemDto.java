package com.pagerealm.api.dto;

import java.time.LocalDateTime;

public class ReviewItemDto {
    public Long reviewId;
    public Integer rating;
    public String body;
    public LocalDateTime createdAt;
    public String userDisplayName;   // 沒 user 就回傳 "匿名"
    public String userAvatarUrl;     // 沒 user 就 null

    public ReviewItemDto() {}

    public ReviewItemDto(Long reviewId, Integer rating, String body, LocalDateTime createdAt,
                         String userDisplayName, String userAvatarUrl) {
        this.reviewId = reviewId;
        this.rating = rating;
        this.body = body;
        this.createdAt = createdAt;
        this.userDisplayName = userDisplayName;
        this.userAvatarUrl = userAvatarUrl;
    }
}
