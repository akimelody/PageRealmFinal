package com.pagerealm.api.service;

import com.pagerealm.api.dto.BookDetailDto;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Date;            // java.sql.Date
import java.time.LocalDate;

@Service
public class BooksService {

    private final JdbcTemplate jdbc;

    public BooksService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // 只用真實存在的欄位：published_at / list_price / cover_image_url
    private static final String SQL_BOOK_DETAIL = """
        SELECT
          b.book_id AS id,
          b.title   AS title,
          COALESCE(b.publisher_name, '')       AS publisherName,
          DATE(b.published_at)                 AS publishedDate,
          COALESCE(b.list_price, 0)            AS price,
          b.currency                           AS currency,
          b.cover_image_url                    AS coverUrl,
          b.rating_avg                         AS ratingAvg,
          b.rating_count                       AS ratingCount
        FROM books b
        WHERE b.book_id = ?
        """;

    public BookDetailDto getBook(long bookId) {
        return jdbc.queryForObject(SQL_BOOK_DETAIL, this::mapDetail, bookId);
    }

    private BookDetailDto mapDetail(ResultSet rs, int rowNum) throws SQLException {
        BookDetailDto dto = new BookDetailDto();
        dto.setId(rs.getLong("id"));
        dto.setTitle(rs.getString("title"));
        dto.setPublisherName(rs.getString("publisherName"));

        // publishedDate: SQL 用 DATE(published_at)，這裡拿 java.sql.Date 再轉 LocalDate
        Date sqlDate = rs.getDate("publishedDate");
        LocalDate published = (sqlDate != null) ? sqlDate.toLocalDate() : null;
        dto.setPublishedDate(published);

        // list_price 是 INT，但 getBigDecimal 可直接讀成 BigDecimal；也可自己轉
        dto.setPrice(rs.getBigDecimal("price"));
        dto.setCurrency(rs.getString("currency"));
        dto.setCoverUrl(rs.getString("coverUrl"));
        dto.setRatingAvg(rs.getBigDecimal("ratingAvg"));
        dto.setRatingCount((Integer) rs.getObject("ratingCount")); // 允許為 null

        return dto;
    }
}
