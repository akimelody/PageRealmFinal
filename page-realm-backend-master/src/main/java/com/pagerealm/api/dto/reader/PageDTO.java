package com.pagerealm.api.dto.reader;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class PageDTO {
    private Long id;              // page_id（可選）
    private Integer pageNo;       // 第幾頁（必要）
    private String contentType;   // "image" | "html" | "xhtml" | "text"...
    private String contentUrl;    // 圖片/檔案可直接給 URL
    private String htmlContent;   // 內嵌 HTML 內容（文字/排版頁）

    public PageDTO() {}

    // ✅ 這就是 ReaderService 目前在用的 5 參數建構子（修好啟動錯誤的關鍵）
    public PageDTO(Long id, Integer pageNo, String contentType, String contentUrl, String htmlContent) {
        this.id = id;
        this.pageNo = pageNo;
        this.contentType = contentType;
        this.contentUrl = contentUrl;
        this.htmlContent = htmlContent;
    }

    // 常見的其他重載：只有圖片或只有 HTML 時好用
    public PageDTO(Long id, Integer pageNo, String contentType, String contentUrl) {
        this(id, pageNo, contentType, contentUrl, null);
    }
    public static PageDTO image(Long id, Integer pageNo, String url) {
        return new PageDTO(id, pageNo, "image", url, null);
    }
    public static PageDTO html(Long id, Integer pageNo, String html) {
        return new PageDTO(id, pageNo, "html", null, html);
    }

    // Getters / Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Integer getPageNo() { return pageNo; }
    public void setPageNo(Integer pageNo) { this.pageNo = pageNo; }

    public String getContentType() { return contentType; }
    public void setContentType(String contentType) { this.contentType = contentType; }

    public String getContentUrl() { return contentUrl; }
    public void setContentUrl(String contentUrl) { this.contentUrl = contentUrl; }

    public String getHtmlContent() { return htmlContent; }
    public void setHtmlContent(String htmlContent) { this.htmlContent = htmlContent; }
}
