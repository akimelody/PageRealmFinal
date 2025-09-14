package com.pagerealm.api.model;

import org.hibernate.annotations.Immutable;
import jakarta.persistence.*;

@Entity(name = "ApiBook")
@Table(name = "books")
@Immutable
public class ApiBook {
  @Id
  @Column(name = "book_id")
  private Long id;

  @Column(name = "title")
  private String title;

  // 刪掉/不要映射不存在的欄位（price、cover_url 等）
  // 真的需要再加；避免 Hibernate 校驗或意外取用時爆炸

  // getter/setter 省略
}
