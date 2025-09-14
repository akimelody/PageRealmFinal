package com.pagerealm.api.repository.reader;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pagerealm.api.model.reader.ReadingProgress;

public interface ReadingProgressRepository extends JpaRepository<ReadingProgress, Long> {
    Optional<ReadingProgress> findByUserIdAndBookId(Long userId, Long bookId);
}
