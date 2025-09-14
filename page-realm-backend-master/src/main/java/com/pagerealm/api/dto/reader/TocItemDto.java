package com.pagerealm.api.dto.reader;

public class TocItemDto {
    private String id;
    private String title;
    private Integer startPage;

    public TocItemDto() {}

    public TocItemDto(String id, String title, Integer startPage) {
        this.id = id;
        this.title = title;
        this.startPage = startPage;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public Integer getStartPage() { return startPage; }

    public void setId(String id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setStartPage(Integer startPage) { this.startPage = startPage; }
}
