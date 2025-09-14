package com.pagerealm.api.repository;

import com.pagerealm.api.model.BookReview;
import com.pagerealm.api.dto.projection.ReviewItemProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ReviewRepository extends JpaRepository<BookReview, Long> {

    // v1：不依賴 is_public/status（馬上可用）
    @Query(value =
        "SELECT " +
        "  r.review_id AS reviewId, " +
        "  r.rating AS rating, " +
        "  r.body AS body, " +
        "  r.created_at AS createdAt, " +
        "  COALESCE(u.display_name, '匿名') AS userDisplayName, " +
        "  NULL AS userAvatarUrl " +               // users 沒 avatar_url，先固定回 null
        "FROM book_reviews r " +
        "LEFT JOIN users u ON u.user_id = r.user_id " +
        "WHERE r.book_id = :bookId " +
        "ORDER BY r.created_at DESC",
        countQuery =
        "SELECT COUNT(*) FROM book_reviews r WHERE r.book_id = :bookId",
        nativeQuery = true)
    Page<ReviewItemProjection> findPublishedByBookId(@Param("bookId") Long bookId, Pageable pageable);

    /* v2（等你跑了上面的 ALTER 後，把上面整段註解，改用這段，即可支援審核/隱藏）
    @Query(value =
        "SELECT " +
        "  r.review_id AS reviewId, " +
        "  r.rating AS rating, " +
        "  r.body AS body, " +
        "  r.created_at AS createdAt, " +
        "  COALESCE(u.display_name, '匿名') AS userDisplayName, " +
        "  NULL AS userAvatarUrl " +
        "FROM book_reviews r " +
        "LEFT JOIN users u ON u.user_id = r.user_id " +
        "WHERE r.book_id = :bookId " +
        "  AND r.status = 'PUBLISHED' " +
        "  AND r.is_public = 1 " +
        "ORDER BY r.created_at DESC",
        countQuery =
        "SELECT COUNT(*) FROM book_reviews r WHERE r.book_id = :bookId AND r.status='PUBLISHED' AND r.is_public=1",
        nativeQuery = true)
    Page<ReviewItemProjection> findPublishedByBookId(@Param("bookId") Long bookId, Pageable pageable);
    */
}
