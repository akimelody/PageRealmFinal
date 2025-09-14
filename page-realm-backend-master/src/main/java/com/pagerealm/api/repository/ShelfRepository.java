package com.pagerealm.api.repository;

import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.model.Entitlement;
import com.pagerealm.api.model.EntitlementId;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ShelfRepository extends JpaRepository<Entitlement, EntitlementId> {

    @Query(
        value =
            "SELECT b.book_id AS id, " +
            "       b.title    AS title, " +
            "       b.cover_image_url AS coverUrl " +
            "FROM entitlements e " +
            "JOIN books b ON b.book_id = e.book_id " +
            "WHERE e.user_id = :userId " +
            "  AND e.status  = :status " +
            "ORDER BY e.granted_at DESC, b.book_id DESC",
        countQuery =
            "SELECT COUNT(*) " +
            "FROM entitlements e " +
            "JOIN books b ON b.book_id = e.book_id " +
            "WHERE e.user_id = :userId " +
            "  AND e.status  = :status",
        nativeQuery = true
    )
    Page<BookCoverProjection> findOwnedCoversByUser(
        @Param("userId") Long userId,
        @Param("status") String status,
        Pageable pageable
    );
}
