package com.pagerealm.api.model.reader;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "book_chapters",
       indexes = @Index(name = "ix_chapter_book_idx", columnList = "book_id,idx"))
public class BookChapter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "chapter_id")
    private Long id;

    @Column(name = "book_id", nullable = false)
    private Long bookId;

    @Column(nullable = false)
    private Integer idx;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "first_page_no", nullable = false)
    private Integer firstPageNo;

    @Column(name = "last_page_no", nullable = false)
    private Integer lastPageNo;

    @Column(name = "created_at", nullable = false, updatable = false, insertable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false, insertable = false)
    private Instant updatedAt;

    public BookChapter() {}

    // --- getters & setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public Integer getIdx() { return idx; }
    public void setIdx(Integer idx) { this.idx = idx; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Integer getFirstPageNo() { return firstPageNo; }
    public void setFirstPageNo(Integer firstPageNo) { this.firstPageNo = firstPageNo; }

    public Integer getLastPageNo() { return lastPageNo; }
    public void setLastPageNo(Integer lastPageNo) { this.lastPageNo = lastPageNo; }

    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
