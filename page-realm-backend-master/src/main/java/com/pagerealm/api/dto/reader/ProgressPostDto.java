package com.pagerealm.api.dto.reader;

public class ProgressPostDto {
    private Integer page;

    public ProgressPostDto() {}

    public ProgressPostDto(Integer page) {
        this.page = page;
    }

    public Integer getPage() { return page; }
    public void setPage(Integer page) { this.page = page; }
}
