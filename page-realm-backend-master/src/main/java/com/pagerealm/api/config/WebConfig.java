package com.pagerealm.api.config;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * 全域 CORS（API 模組）
 * 允許帶憑證，白名單前端網址（localhost:3000）。
 */
@ConditionalOnProperty(
        name = "pagerealm.api.webconfig.enabled",
        havingValue = "true",
        matchIfMissing = false
)
//@Configuration("apiWebConfig")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                // 必須列出具體來源，credentials 才能設為 true
                .allowedOriginPatterns("http://localhost:3000", "http://127.0.0.1:3000")
                .allowedMethods("GET","POST","PUT","DELETE","PATCH","OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
