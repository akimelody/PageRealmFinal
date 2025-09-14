package com.pagerealm.api.repository.reader;

import com.pagerealm.api.model.reader.BookChapter;
import com.pagerealm.api.model.reader.BookPage;
import com.pagerealm.api.model.reader.Bookmark;
import com.pagerealm.api.model.reader.ReadingProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.*;

public interface BookChapterRepository extends JpaRepository<BookChapter, Long> {
    List<BookChapter> findByBookIdOrderByIdxAsc(Long bookId);

    @Query("select c from BookChapter c where c.bookId = :bookId and :pageNo between c.firstPageNo and c.lastPageNo")
    Optional<BookChapter> findByBookIdAndContainingPage(Long bookId, Integer pageNo);
}






