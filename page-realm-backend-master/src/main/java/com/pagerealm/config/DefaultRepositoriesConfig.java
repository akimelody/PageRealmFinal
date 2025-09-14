package com.pagerealm.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EnableJpaRepositories(
    basePackages = "com.pagerealm",
    // 把 Secondary 的 repository 故意排除，避免綁錯資料源
    excludeFilters = @ComponentScan.Filter(
        type = FilterType.REGEX,
        pattern = "com\\.pagerealm\\.api\\.repository\\..*"
    ),
    entityManagerFactoryRef = "entityManagerFactory", // 預設（他們 test2）
    transactionManagerRef  = "transactionManager"
)
public class DefaultRepositoriesConfig { }
