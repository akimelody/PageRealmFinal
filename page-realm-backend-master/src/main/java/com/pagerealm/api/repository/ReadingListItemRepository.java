package com.pagerealm.api.repository;

import com.pagerealm.api.dto.BookCoverProjection;
import com.pagerealm.api.model.ApiBook;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ReadingListItemRepository extends JpaRepository<ApiBook, Long> {

    @Query(value = """
        SELECT b.book_id AS id, b.title AS title, COALESCE(b.cover_url, b.cover_image_url) AS coverUrl
        FROM reading_list_items rli
        JOIN books b ON b.book_id = rli.book_id
        WHERE rli.list_id = :listId
        ORDER BY rli.added_at DESC, b.book_id DESC
        """,
        countQuery = "SELECT COUNT(*) FROM reading_list_items WHERE list_id = :listId",
        nativeQuery = true)
    Page<BookCoverProjection> findCoversByListId(@Param("listId") Long listId, Pageable pageable);
}
