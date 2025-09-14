package com.pagerealm.api.service.reader;

import com.pagerealm.api.dto.reader.BookmarkDTO;
import com.pagerealm.api.dto.reader.ChapterDTO;
import com.pagerealm.api.dto.reader.PageDTO;
import com.pagerealm.api.dto.reader.ProgressDTO;
import com.pagerealm.api.model.reader.BookChapter;
import com.pagerealm.api.model.reader.BookPage;
import com.pagerealm.api.model.reader.Bookmark;
import com.pagerealm.api.model.reader.ReadingProgress;
import com.pagerealm.api.repository.reader.BookChapterRepository;
import com.pagerealm.api.repository.reader.BookPageRepository;
import com.pagerealm.api.repository.reader.BookmarkRepository;
import com.pagerealm.api.repository.reader.ReadingProgressRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ReaderService {

    private final BookChapterRepository chapterRepo;
    private final BookPageRepository pageRepo;
    private final BookmarkRepository bookmarkRepo;
    private final ReadingProgressRepository progressRepo;

    @PersistenceContext
    private EntityManager em;

    public ReaderService(BookChapterRepository chapterRepo,
                         BookPageRepository pageRepo,
                         BookmarkRepository bookmarkRepo,
                         ReadingProgressRepository progressRepo) {
        this.chapterRepo = chapterRepo;
        this.pageRepo = pageRepo;
        this.bookmarkRepo = bookmarkRepo;
        this.progressRepo = progressRepo;
    }

    /** 讀單頁（依 bookId + pageNo） */
    public Optional<PageDTO> getPage(Long bookId, int pageNo) {
        return pageRepo.findByBookIdAndPageNo(bookId, pageNo)
            .map(p -> new PageDTO(
                p.getChapterId(),
                p.getPageNo(),
                p.getContentType(),
                p.getContentUrl(),
                p.getHtmlContent()
            ));
    }

    /** 章節的第一頁（跳轉用） */
    public Optional<Integer> firstPageOfChapter(Long bookId, Long chapterId) {
        return chapterRepo.findById(chapterId)
            .filter(c -> c.getBookId().equals(bookId))
            .map(BookChapter::getFirstPageNo);
    }

    /** 讀下一批頁（依章節、起始頁、筆數）— 用 JPQL，不依賴長方法名 */
    public List<PageDTO> nextPages(Long bookId, Long chapterId, int startPageNo, int limit) {
        List<BookPage> pages = em.createQuery(
                "SELECT p FROM BookPage p " +
                "WHERE p.bookId = :bookId " +
                "  AND p.chapterId = :chapterId " +
                "  AND p.pageNo >= :start " +
                "ORDER BY p.pageNo ASC",
                BookPage.class)
            .setParameter("bookId", bookId)
            .setParameter("chapterId", chapterId)
            .setParameter("start", startPageNo)
            .setMaxResults(limit)
            .getResultList();

        return pages.stream()
            .map(p -> new PageDTO(
                p.getChapterId(),
                p.getPageNo(),
                p.getContentType(),
                p.getContentUrl(),
                p.getHtmlContent()
            ))
            .collect(Collectors.toList());
    }

    /** 全部章節清單（依 idx 升冪） */
    public List<ChapterDTO> getChapters(Long bookId) {
        return chapterRepo.findByBookIdOrderByIdxAsc(bookId).stream()
            .map(c -> new ChapterDTO(
                c.getId(),
                c.getIdx(),
                c.getTitle(),
                c.getFirstPageNo(),
                c.getLastPageNo()
            ))
            .collect(Collectors.toList());
    }

    /** 由頁碼找所屬章節 — JPQL，不依賴 Repository 自訂方法 */
    public Optional<ChapterDTO> getChapterByPageNo(Long bookId, int pageNo) {
        List<BookChapter> list = em.createQuery(
                "SELECT c FROM BookChapter c " +
                "WHERE c.bookId = :bookId " +
                "  AND :pageNo BETWEEN c.firstPageNo AND c.lastPageNo " +
                "ORDER BY c.idx ASC",
                BookChapter.class)
            .setParameter("bookId", bookId)
            .setParameter("pageNo", pageNo)
            .setMaxResults(1)
            .getResultList();

        return list.stream().findFirst().map(c -> new ChapterDTO(
            c.getId(),
            c.getIdx(),
            c.getTitle(),
            c.getFirstPageNo(),
            c.getLastPageNo()
        ));
    }

    /** 取得書籤（依 updated_at DESC；Repository 若已提供排序方法就直接用） */
    public List<BookmarkDTO> getBookmarks(Long userId, Long bookId) {
        return bookmarkRepo.findByUserIdAndBookIdOrderByUpdatedAtDesc(userId, bookId).stream()
            .map(b -> new BookmarkDTO(
                b.getId(),
                b.getPageNo(),
                b.getTitle(),
                b.getUpdatedAt() != null ? b.getUpdatedAt().toString() : ""
            ))
            .collect(Collectors.toList());
    }

    /** 新增書籤（不手動 setUpdatedAt，交給 DB/JPA） */
    @Transactional
    public BookmarkDTO addBookmark(Long userId, Long bookId, int pageNo, String title) {
        Bookmark b = new Bookmark();
        b.setUserId(userId);
        b.setBookId(bookId);
        b.setPageNo(pageNo);
        b.setTitle(title);
        Bookmark saved = bookmarkRepo.save(b);
        return new BookmarkDTO(
            saved.getId(),
            saved.getPageNo(),
            saved.getTitle(),
            saved.getUpdatedAt() != null ? saved.getUpdatedAt().toString() : ""
        );
    }

    /** 刪除書籤（最小權限檢查） */
    @Transactional
    public void deleteBookmark(Long userId, Long bookId, Long bookmarkId) {
        bookmarkRepo.findById(bookmarkId).ifPresent(b -> {
            if (b.getUserId().equals(userId) && b.getBookId().equals(bookId)) {
                bookmarkRepo.deleteById(bookmarkId);
            }
        });
    }

    /** 讀取閱讀進度 */
    public Optional<ProgressDTO> getProgress(Long userId, Long bookId) {
        return progressRepo.findByUserIdAndBookId(userId, bookId)
            .map(p -> new ProgressDTO(p.getLastPageNo() != null ? p.getLastPageNo() : 1));
    }

    /** 儲存閱讀進度（無則建、有則更） */
    @Transactional
    public ProgressDTO saveProgress(Long userId, Long bookId, int lastPageNo) {
        ReadingProgress p = progressRepo.findByUserIdAndBookId(userId, bookId)
            .orElseGet(ReadingProgress::new);
        p.setUserId(userId);
        p.setBookId(bookId);
        p.setLastPageNo(lastPageNo);
        ReadingProgress saved = progressRepo.save(p);
        return new ProgressDTO(saved.getLastPageNo() != null ? saved.getLastPageNo() : lastPageNo);
    }
}
