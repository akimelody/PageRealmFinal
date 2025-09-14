package com.pagerealm.api.repository;

import com.pagerealm.api.dto.BookCardProjection;
import com.pagerealm.api.model.ApiBook;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface RankRepository extends JpaRepository<ApiBook, Long> {

    /* ================================
       1) 全品類（綜合）排行：/api/ranks/all
       依 rating_avg DESC, published_date DESC 排序
       ================================= */
	@Query(value = """
		    SELECT
		      b.book_id   AS id,
		      b.title     AS title,
		      IFNULL(GROUP_CONCAT(DISTINCT c.name ORDER BY bc.display_order SEPARATOR '、'), '') AS authors,
		      b.list_price AS price,
		      b.cover_image_url AS coverUrl
		    FROM books b
		    LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR'
		    LEFT JOIN creators      c  ON c.creator_id = bc.creator_id
		    GROUP BY b.book_id
		    ORDER BY b.rating_avg DESC, DATE(b.published_at) DESC
		    """,
		    countQuery = """
		    SELECT COUNT(*) FROM books b
		    """,
		    nativeQuery = true)
		List<BookCardProjection> findTopAll(org.springframework.data.domain.Pageable pageable);


    /* ================================
       2) 依主類別（categories.code）排行：/api/ranks/by-category?code=LN
       例：LN / MANGA / LIT / MAG / PRACTICAL
       ================================= */
	@Query(value = """
		    SELECT
		      b.book_id   AS id,
		      b.title     AS title,
		      IFNULL(GROUP_CONCAT(DISTINCT c.name ORDER BY bc.display_order SEPARATOR '、'), '') AS authors,
		      b.list_price AS price,
		      b.cover_image_url AS coverUrl
		    FROM books b
		    JOIN categories cat ON cat.category_id = b.category_id
		    LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR'
		    LEFT JOIN creators      c  ON c.creator_id = bc.creator_id
		    WHERE cat.code = :code
		    GROUP BY b.book_id
		    ORDER BY b.rating_avg DESC, DATE(b.published_at) DESC
		    """,
		    countQuery = """
		    SELECT COUNT(*)
		    FROM books b
		    JOIN categories cat ON cat.category_id = b.category_id
		    WHERE cat.code = :code
		    """,
		    nativeQuery = true)
		List<BookCardProjection> findTopByCategoryCode(@Param("code") String categoryCode,
		                                               org.springframework.data.domain.Pageable pageable);

    /* ================================
       3) 依標籤（tags.name）排行：/api/ranks/by-tag?name=少年
       **如果你的表名不是 book_tags / tags，請把兩個 JOIN 的表名改掉**
       ================================= */
	@Query(value = """
		    SELECT
		      b.book_id   AS id,
		      b.title     AS title,
		      IFNULL(GROUP_CONCAT(DISTINCT c.name ORDER BY bc.display_order SEPARATOR '、'), '') AS authors,
		      b.list_price AS price,
		      b.cover_image_url AS coverUrl
		    FROM books b
		    JOIN book_tags bt ON bt.book_id = b.book_id
		    JOIN tags      t  ON t.tag_id   = bt.tag_id
		    LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR'
		    LEFT JOIN creators      c  ON c.creator_id = bc.creator_id
		    WHERE t.name = :tagName
		    GROUP BY b.book_id
		    ORDER BY b.rating_avg DESC, DATE(b.published_at) DESC
		    """,
		    nativeQuery = true)
		List<BookCardProjection> findTopByTagName(@Param("tagName") String tagName,
		                                          org.springframework.data.domain.Pageable pageable);

    /* ================================
       4) 依日期窗排行（日/週/月）：/api/ranks/by-date?range=week
       這裡用 published_date 作為時間窗；若 sinceDate 為 NULL 就不過濾
       ================================= */
	@Query(value = """
		    SELECT
		      b.book_id   AS id,
		      b.title     AS title,
		      IFNULL(GROUP_CONCAT(DISTINCT c.name ORDER BY bc.display_order SEPARATOR '、'), '') AS authors,
		      b.list_price AS price,
		      b.cover_image_url AS coverUrl
		    FROM books b
		    LEFT JOIN book_creators bc ON bc.book_id = b.book_id AND bc.role = 'AUTHOR'
		    LEFT JOIN creators      c  ON c.creator_id = bc.creator_id
		    WHERE (:sinceDate IS NULL OR DATE(b.published_at) >= :sinceDate)
		    GROUP BY b.book_id
		    ORDER BY b.rating_avg DESC, DATE(b.published_at) DESC
		    """,
		    countQuery = """
		    SELECT COUNT(*)
		    FROM books b
		    WHERE (:sinceDate IS NULL OR DATE(b.published_at) >= :sinceDate)
		    """,
		    nativeQuery = true)
		List<BookCardProjection> findTopBySinceDate(@Param("sinceDate") java.time.LocalDate sinceDate,
		                                            org.springframework.data.domain.Pageable pageable);

}
