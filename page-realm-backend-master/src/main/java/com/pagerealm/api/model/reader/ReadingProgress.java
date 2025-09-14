package com.pagerealm.api.model.reader;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "reading_progress",
       uniqueConstraints = @UniqueConstraint(name="uk_user_book", columnNames={"user_id","book_id"}))
public class ReadingProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "progress_id")
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "book_id", nullable = false)
    private Long bookId;

    @Column(name = "last_page_no", nullable = false)
    private Integer lastPageNo;

    @Column(name = "updated_at", nullable = false, insertable = false)
    private Instant updatedAt;

    public ReadingProgress() {}

    // --- getters & setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public Integer getLastPageNo() { return lastPageNo; }
    public void setLastPageNo(Integer lastPageNo) { this.lastPageNo = lastPageNo; }

    public Instant getUpdatedAt() { return updatedAt; }
}
