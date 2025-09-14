package com.pagerealm.api.repository.reader;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pagerealm.api.model.reader.BookPage;

public interface BookPageRepository extends JpaRepository<BookPage, Long> {
    Optional<BookPage> findByBookIdAndPageNo(Long bookId, Integer pageNo);

    // 修正：原檔名被截斷了（...GreaterThanE...erByPageNoAsc）
    // 正確應為 GreaterThanEqual + OrderByPageNoAsc，對應欄位 book_id, chapter_id, page_no
    List<BookPage> findByBookIdAndChapterIdAndPageNoGreaterThanEqualOrderByPageNoAsc(
        Long bookId,
        Long chapterId,
        Integer startPageNo
    );
}
