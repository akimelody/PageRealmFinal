package com.pagerealm.api.dto.reader;

public class ProgressGetDto {
    private Long bookId;
    private Integer page;

    public ProgressGetDto() {}

    public ProgressGetDto(Long bookId, Integer page) {
        this.bookId = bookId;
        this.page = page;
    }

    public Long getBookId() { return bookId; }
    public Integer getPage() { return page; }

    public void setBookId(Long bookId) { this.bookId = bookId; }
    public void setPage(Integer page) { this.page = page; }
}
