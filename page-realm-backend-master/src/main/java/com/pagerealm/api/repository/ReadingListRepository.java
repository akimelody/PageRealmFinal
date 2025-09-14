// src/main/java/com/pagerealm/api/repository/ReadingListRepository.java
package com.pagerealm.api.repository;

import com.pagerealm.api.model.ReadingList;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReadingListRepository extends JpaRepository<ReadingList, Long> {
    List<ReadingList> findByUserIdOrderByUpdatedAtDesc(Long userId);
    Optional<ReadingList> findByUserIdAndName(Long userId, String name);
}
