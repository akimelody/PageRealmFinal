package com.pagerealm.api.dto;

import java.math.BigDecimal;

public interface BookCardProjection {
    Long getId();
    String getTitle();
    String getAuthors();
    BigDecimal getPrice();
    String getCoverUrl();
}
