package com.pagerealm.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "book_reviews")
public class BookReview {
    @Id
    @Column(name = "review_id")
    private Long id;

    public BookReview() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
}
