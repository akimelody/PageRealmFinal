package com.pagerealm.api.controller;

import com.pagerealm.api.dto.BookDetailDto;
import com.pagerealm.api.service.BooksService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController("apiBooksController")
@RequestMapping("/api/books")
public class BooksController {

    private final BooksService booksService;

    public BooksController(BooksService booksService) {
        this.booksService = booksService;
    }

    @GetMapping("/{bookId}")
    public ResponseEntity<BookDetailDto> getDetail(@PathVariable Long bookId) {
        BookDetailDto dto = booksService.getBook(bookId); // ← 這行就不會型別錯誤了
        return ResponseEntity.ok(dto);
    }
}
