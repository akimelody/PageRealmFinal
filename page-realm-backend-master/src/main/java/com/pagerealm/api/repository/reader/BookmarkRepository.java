package com.pagerealm.api.repository.reader;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pagerealm.api.model.reader.Bookmark;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    List<Bookmark> findByUserIdAndBookIdOrderByUpdatedAtDesc(Long userId, Long bookId);
}
