package com.pagerealm.api.repository;

import com.pagerealm.api.model.ApiBook;
import com.pagerealm.api.dto.BookCardProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface SearchRepository extends JpaRepository<ApiBook, Long> {

    @Query(
        value =
            "SELECT " +
            "  b.book_id AS id, " +
            "  b.title   AS title, " +
            "  IFNULL(GROUP_CONCAT(DISTINCT cr.name ORDER BY bc.display_order SEPARATOR '、'), '') AS authors, " +
            "  COALESCE(b.list_price, 0) AS price, " +
            "  b.cover_image_url AS coverUrl " +
            "FROM books b " +
            "LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR' " +
            "LEFT JOIN creators      cr ON cr.creator_id = bc.creator_id " +
            "LEFT JOIN book_tags     bt ON bt.book_id   = b.book_id " +
            "LEFT JOIN tags           t ON t.tag_id     = bt.tag_id " +
            "WHERE ( " +
            "    :keyword IS NULL OR :keyword = '' OR " +
            "    b.title LIKE CONCAT('%', :keyword, '%') OR " +
            "    cr.name LIKE CONCAT('%', :keyword, '%') OR " +
            "    t.name  LIKE CONCAT('%', :keyword, '%') " +
            ") " +
            "GROUP BY " +
            "  b.book_id, b.title, b.cover_image_url, b.rating_avg, b.published_at " +
            "ORDER BY b.rating_avg DESC, DATE(b.published_at) DESC",
        countQuery =
            "SELECT COUNT(DISTINCT b.book_id) " +
            "FROM books b " +
            "LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR' " +
            "LEFT JOIN creators      cr ON cr.creator_id = bc.creator_id " +
            "LEFT JOIN book_tags     bt ON bt.book_id   = b.book_id " +
            "LEFT JOIN tags           t ON t.tag_id     = bt.tag_id " +
            "WHERE ( " +
            "    :keyword IS NULL OR :keyword = '' OR " +
            "    b.title LIKE CONCAT('%', :keyword, '%') OR " +
            "    cr.name LIKE CONCAT('%', :keyword, '%') OR " +
            "    t.name  LIKE CONCAT('%', :keyword, '%') " +
            ") ",
        nativeQuery = true
    )
    Page<BookCardProjection> search(
        @Param("categoryCode") String categoryCode, // 先保留參數，不在 SQL 使用
        @Param("keyword") String keyword,
        Pageable pageable
    );
}
