// src/main/java/com/pagerealm/api/model/ReadingListItem.java
package com.pagerealm.api.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reading_list_items")
public class ReadingListItem {

    @EmbeddedId
    private ReadingListItemId id;

    @Column(name = "added_at", nullable = false)
    private LocalDateTime addedAt = LocalDateTime.now();

    public ReadingListItem() {}
    public ReadingListItem(Long listId, Long bookId) {
        this.id = new ReadingListItemId(listId, bookId);
    }

    // getters/setters
    public ReadingListItemId getId() { return id; }
    public void setId(ReadingListItemId id) { this.id = id; }
    public LocalDateTime getAddedAt() { return addedAt; }
    public void setAddedAt(LocalDateTime addedAt) { this.addedAt = addedAt; }
}
