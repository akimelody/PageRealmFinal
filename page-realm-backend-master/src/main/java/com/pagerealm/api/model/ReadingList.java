// src/main/java/com/pagerealm/api/model/ReadingList.java
package com.pagerealm.api.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reading_lists",
       uniqueConstraints = @UniqueConstraint(name = "uq_user_listname", columnNames = {"user_id", "name"}))
public class ReadingList {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "list_id")
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "is_default", nullable = false)
    private boolean isDefault;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() { this.updatedAt = LocalDateTime.now(); }

    public ReadingList() {}
    public ReadingList(Long userId, String name, boolean isDefault) {
        this.userId = userId;
        this.name = name;
        this.isDefault = isDefault;
    }

    // getters/setters...
    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
    public boolean isDefault() { return isDefault; }
    public void setId(Long id) { this.id = id; }
    public void setUserId(Long userId) { this.userId = userId; }
    public void setName(String name) { this.name = name; }
    public void setDefault(boolean aDefault) { isDefault = aDefault; }
}
