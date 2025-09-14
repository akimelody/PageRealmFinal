package com.pagerealm.api.model.reader;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "book_pages",
       uniqueConstraints = @UniqueConstraint(name="uk_book_page_no", columnNames={"book_id","page_no"}),
       indexes = @Index(name = "ix_book_chapter_page", columnList = "book_id,chapter_id,page_no"))
public class BookPage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "page_id")
    private Long id;

    @Column(name = "book_id", nullable = false)
    private Long bookId;

    @Column(name = "chapter_id", nullable = false)
    private Long chapterId;

    @Column(name = "page_no", nullable = false)
    private Integer pageNo;

    @Column(name = "content_type", nullable = false, length = 50)
    private String contentType; // image/html/text

    @Column(name = "content_url", length = 500)
    private String contentUrl;

    @Lob
    @Column(name = "html_content", columnDefinition = "MEDIUMTEXT")
    private String htmlContent;

    @Column(name = "created_at", nullable = false, updatable = false, insertable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false, insertable = false)
    private Instant updatedAt;

    public BookPage() {}

    // --- getters & setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public Long getChapterId() { return chapterId; }
    public void setChapterId(Long chapterId) { this.chapterId = chapterId; }

    public Integer getPageNo() { return pageNo; }
    public void setPageNo(Integer pageNo) { this.pageNo = pageNo; }

    public String getContentType() { return contentType; }
    public void setContentType(String contentType) { this.contentType = contentType; }

    public String getContentUrl() { return contentUrl; }
    public void setContentUrl(String contentUrl) { this.contentUrl = contentUrl; }

    public String getHtmlContent() { return htmlContent; }
    public void setHtmlContent(String htmlContent) { this.htmlContent = htmlContent; }

    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
