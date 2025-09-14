package com.pagerealm.config;

import javax.sql.DataSource;
import jakarta.persistence.EntityManagerFactory;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.orm.jpa.EntityManagerFactoryBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@EnableTransactionManagement
@EnableJpaAuditing
@EntityScan(basePackages = "com.pagerealm") // 保險起見掃全域實體
public class DefaultJpaConfig {

  // 讀取「他們」的預設資料源設定：spring.datasource.*
  @Bean
  @Primary
  @ConfigurationProperties("spring.datasource")
  public DataSourceProperties defaultDataSourceProperties() {
    return new DataSourceProperties();
  }

  @Bean(name = "dataSource")
  @Primary
  @ConfigurationProperties("spring.datasource.hikari") // 若沒用 Hikari 可移除這行
  public DataSource defaultDataSource() {
    return defaultDataSourceProperties().initializeDataSourceBuilder().build();
  }

  // 這就是大家熟悉的名字：entityManagerFactory（預設組）
  @Bean(name = "entityManagerFactory")
  @Primary
  public LocalContainerEntityManagerFactoryBean defaultEntityManagerFactory(
      EntityManagerFactoryBuilder builder,
      @Qualifier("dataSource") DataSource dataSource) {
    return builder
        .dataSource(dataSource)
        .packages("com.pagerealm")   // 掃到 authentication 的 entity 即可
        .persistenceUnit("default")
        .build();
  }

  // 同名的預設 transactionManager
  @Bean(name = "transactionManager")
  @Primary
  public JpaTransactionManager defaultTransactionManager(
      @Qualifier("entityManagerFactory") EntityManagerFactory emf) {
    return new JpaTransactionManager(emf);
  }
}
