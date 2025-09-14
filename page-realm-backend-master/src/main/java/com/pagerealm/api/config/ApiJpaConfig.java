package com.pagerealm.api.config;

import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EnableJpaRepositories(basePackages = {
    "com.pagerealm.api.repository"
})
@EntityScan(basePackages = {
    "com.pagerealm.api.model"
})
public class ApiJpaConfig {
    // 使用 Spring Boot 預設的 EntityManager/TransactionManager，不額外宣告
}
