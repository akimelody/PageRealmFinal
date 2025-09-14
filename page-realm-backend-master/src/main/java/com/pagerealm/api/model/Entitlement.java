package com.pagerealm.api.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "entitlements")
@IdClass(EntitlementId.class)
public class Entitlement {

    @Id
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Id
    @Column(name = "book_id", nullable = false)
    private Long bookId;

    @Column(name = "status", nullable = false, length = 20)
    private String status = "OWNED";

    // DB 有 DEFAULT CURRENT_TIMESTAMP；為了讓預設值生效，避免 JPA 主動塞值：
    @Column(name = "granted_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime grantedAt;

    public Entitlement() {}

    public Entitlement(Long userId, Long bookId, String status) {
        this.userId = userId;
        this.bookId = bookId;
        this.status = status;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getGrantedAt() { return grantedAt; }
}
