package com.pagerealm.api.dto.reader;

public class BookReaderDto {
    private Long id;
    private String title;
    private String coverUrl;

    public BookReaderDto() { }

    public BookReaderDto(Long id, String title, String coverUrl) {
        this.id = id;
        this.title = title;
        this.coverUrl = coverUrl;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getCoverUrl() { return coverUrl; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
}
