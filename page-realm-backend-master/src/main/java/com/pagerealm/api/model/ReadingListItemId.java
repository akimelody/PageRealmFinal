// src/main/java/com/pagerealm/api/model/ReadingListItemId.java
package com.pagerealm.api.model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ReadingListItemId implements Serializable {
    private Long listId;
    private Long bookId;

    public ReadingListItemId() {}
    public ReadingListItemId(Long listId, Long bookId) {
        this.listId = listId; this.bookId = bookId;
    }
    // getters/setters/equals/hashCode
    public Long getListId() { return listId; }
    public Long getBookId() { return bookId; }
    public void setListId(Long listId) { this.listId = listId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ReadingListItemId that)) return false;
        return Objects.equals(listId, that.listId) && Objects.equals(bookId, that.bookId);
    }
    @Override public int hashCode() { return Objects.hash(listId, bookId); }
}
