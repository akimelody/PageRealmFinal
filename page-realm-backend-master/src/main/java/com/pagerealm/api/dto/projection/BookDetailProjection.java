package com.pagerealm.api.dto.projection;

import java.math.BigDecimal;

public interface BookDetailProjection {
    Long getId();
    String getTitle();
    String getAuthors();
    String getPublisherName();
    java.sql.Date getPublishedDate();   // ← 改用 java.sql.Date
    BigDecimal getPrice();
    String getCurrency();
    String getCoverUrl();
    BigDecimal getRatingAvg();
    Integer getRatingCount();
    String getTags();                   // "奇幻、冒險"
}
