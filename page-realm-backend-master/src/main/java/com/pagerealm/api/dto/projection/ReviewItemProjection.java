package com.pagerealm.api.dto.projection;

public interface ReviewItemProjection {
    Long getReviewId();
    Integer getRating();
    String getBody();
    java.sql.Timestamp getCreatedAt();  // ← 改用 java.sql.Timestamp
    String getUserDisplayName();
    String getUserAvatarUrl();          // 先回 null
}
