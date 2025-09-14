package com.pagerealm.authentication.security.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;

@Configuration
public class AuthBeans {

    /**
     * 提供 AuthenticationManager 給需要的地方（例如 AuthController）。
     * Spring 會用現有的 AuthenticationProvider / UserDetailsService / PasswordEncoder 來建構它。
     */
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }
}
