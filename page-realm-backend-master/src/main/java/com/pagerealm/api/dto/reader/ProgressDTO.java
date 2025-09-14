package com.pagerealm.api.dto.reader;

public class ProgressDTO {
    private Long bookId;      // 若你原本沒有 bookId，可以保留但不使用
    private Integer page;

    public ProgressDTO() {}

    // 你原本若有全參數建構子，可保留；這個是常見型態
    public ProgressDTO(Long bookId, Integer page) {
        this.bookId = bookId;
        this.page = page;
    }

    // ✅ 相容 ReaderService 的用法：只傳頁數
    public ProgressDTO(int page) {
        this.page = page;
    }

    // 可選：避免 auto-boxing 差異
    public ProgressDTO(Integer page) {
        this.page = page;
    }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public Integer getPage() { return page; }
    public void setPage(Integer page) { this.page = page; }
}
