package com.pagerealm.api.repository;

import com.pagerealm.api.dto.BookDetailDto;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.repository.CrudRepository;

@Repository
public interface ApiBookRepository extends CrudRepository<BookDetailDto, Long> {

    @Query(value =
        "SELECT\n" +
        "  b.book_id AS id,\n" +
        "  b.isbn13 AS isbn13,\n" +
        "  b.title AS title,\n" +
        "  b.subtitle AS subtitle,\n" +
        "  IFNULL(GROUP_CONCAT(DISTINCT cr.name ORDER BY bc.display_order SEPARATOR '、'), b.author) AS authors,\n" +
        "  COALESCE(b.publisher_name, '') AS publisherName,\n" +   // ← 改這裡
        "  '' AS categoryCode,\n" +
        "  '' AS categoryName,\n" +
        "  COALESCE(b.list_price, 0) AS price,\n" +
        "  b.currency AS currency,\n" +
        "  b.cover_image_url AS coverUrl,\n" +
        "  b.description AS description,\n" +
        "  COALESCE(b.rating_avg, 0) AS ratingAvg,\n" +
        "  COALESCE(b.rating_count, 0) AS ratingCount,\n" +
        "  b.`language` AS language,\n" +
        "  b.pages AS pages,\n" +
        "  DATE(b.published_at) AS publishedDate,\n" +            // ← 改這裡
        "  b.preview_page_count AS previewPageCount,\n" +
        "  b.sample_url AS sampleUrl\n" +
        "FROM books b\n" +
        "LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR'\n" +
        "LEFT JOIN creators cr ON cr.creator_id = bc.creator_id\n" +
        "WHERE b.book_id = :bookId\n" +
        "GROUP BY\n" +
        "  b.book_id, b.isbn13, b.title, b.subtitle,\n" +
        "  b.publisher_name,\n" +                                  // ← 改這裡
        "  b.list_price, b.currency, b.cover_image_url,\n" +
        "  b.description, b.rating_avg, b.rating_count,\n" +
        "  b.`language`, b.pages, b.published_at,\n" +
        "  b.preview_page_count, b.sample_url",
        nativeQuery = true)
    BookDetailDto getBookDetail(@Param("bookId") Long bookId);
}
