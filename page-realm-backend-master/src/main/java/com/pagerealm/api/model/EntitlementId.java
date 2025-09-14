package com.pagerealm.api.model;

import java.io.Serializable;
import java.util.Objects;

public class EntitlementId implements Serializable {
    private Long userId;
    private Long bookId;

    public EntitlementId() {}

    public EntitlementId(Long userId, Long bookId) {
        this.userId = userId;
        this.bookId = bookId;
    }

    public Long getUserId() { return userId; }
    public Long getBookId() { return bookId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof EntitlementId)) return false;
        EntitlementId that = (EntitlementId) o;
        return Objects.equals(userId, that.userId) &&
               Objects.equals(bookId, that.bookId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(userId, bookId);
    }
}
