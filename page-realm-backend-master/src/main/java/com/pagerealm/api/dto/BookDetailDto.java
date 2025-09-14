package com.pagerealm.api.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class BookDetailDto {
    private Long id;
    private String title;
    private String publisherName;
    private LocalDate publishedDate;   // 統一用 LocalDate
    private BigDecimal price;
    private String currency;
    private String coverUrl;
    private BigDecimal ratingAvg;
    private Integer ratingCount;

    public BookDetailDto() {}

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }

    public String getPublisherName() {
        return publisherName;
    }
    public void setPublisherName(String publisherName) {
        this.publisherName = publisherName;
    }

    public LocalDate getPublishedDate() {
        return publishedDate;
    }
    public void setPublishedDate(LocalDate publishedDate) {   // << 只收 LocalDate
        this.publishedDate = publishedDate;
    }

    public BigDecimal getPrice() {
        return price;
    }
    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getCurrency() {
        return currency;
    }
    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getCoverUrl() {
        return coverUrl;
    }
    public void setCoverUrl(String coverUrl) {
        this.coverUrl = coverUrl;
    }

    public BigDecimal getRatingAvg() {
        return ratingAvg;
    }
    public void setRatingAvg(BigDecimal ratingAvg) {
        this.ratingAvg = ratingAvg;
    }

    public Integer getRatingCount() {
        return ratingCount;
    }
    public void setRatingCount(Integer ratingCount) {
        this.ratingCount = ratingCount;
    }
}
