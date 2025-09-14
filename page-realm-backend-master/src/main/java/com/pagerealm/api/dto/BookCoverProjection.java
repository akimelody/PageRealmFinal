// src/main/java/com/pagerealm/api/dto/BookCoverProjection.java
package com.pagerealm.api.dto;

public interface BookCoverProjection {
    Long getId();        // book_id
    String getTitle();
    String getCoverUrl();
}
