package com.pagerealm.api.config;

import javax.sql.DataSource;
import jakarta.persistence.EntityManagerFactory;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.orm.jpa.EntityManagerFactoryBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@ConditionalOnProperty(
  prefix = "spring.datasource.api",
  name = {"url", "username"},   // 這兩個都有才啟用這組設定
  matchIfMissing = false
)
@EnableJpaRepositories(
  basePackages = "com.pagerealm.api.repository",
  entityManagerFactoryRef = "apiEntityManagerFactory",
  transactionManagerRef  = "apiTransactionManager"
)
public class ApiDataSourceConfig {

  @Bean
  @ConfigurationProperties("spring.datasource.api")
  public DataSourceProperties apiDataSourceProperties() {
    return new DataSourceProperties();
  }

  @Bean(name = "apiDataSource")
  @ConfigurationProperties("spring.datasource.api.hikari") // 沒用 Hikari 可移除此行
  public DataSource apiDataSource(
      @Qualifier("apiDataSourceProperties") DataSourceProperties props) {
    return props.initializeDataSourceBuilder().build();
  }

  @Bean(name = "apiEntityManagerFactory")
  public LocalContainerEntityManagerFactoryBean apiEntityManagerFactory(
      EntityManagerFactoryBuilder builder,
      @Qualifier("apiDataSource") DataSource dataSource) {
    return builder
        .dataSource(dataSource)
        .packages("com.pagerealm.api.model")  // 你的 API 專用實體所在封包
        .persistenceUnit("apiPU")
        .build();
  }

  @Bean(name = "apiTransactionManager")
  public JpaTransactionManager apiTransactionManager(
      @Qualifier("apiEntityManagerFactory") EntityManagerFactory emf) {
    return new JpaTransactionManager(emf);
  }
}
