package com.isolative.backend.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.util.Set;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@Profile("prod")
public class ProductionWebConfig implements WebMvcConfigurer {
    public ProductionWebConfig(AppProperties properties) {
        var origins = properties.getCors().getAllowedOrigins();
        if (origins.isEmpty() || origins.stream().anyMatch(s -> !s.matches("https://[A-Za-z0-9.-]+(:[0-9]+)?"))) {
            throw new IllegalStateException("Configure exact HTTPS CORS_ALLOWED_ORIGINS for production.");
        }
        var captcha = properties.getTurnstile();
        if (!captcha.isEnabled() || captcha.getSecretKey() == null || captcha.getSecretKey().isBlank()
            || captcha.getAllowedHostnames().stream().noneMatch(h -> !h.isBlank())) {
            throw new IllegalStateException("Configure Turnstile secret and hostnames for production.");
        }
        if (!properties.getSecurity().getJwt().isCookieSecure()) {
            throw new IllegalStateException("Secure cookies are required in production.");
        }
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new BrowserWriteGuard()).addPathPatterns("/api/v1/admin/**", "/api/v1/auth/**");
    }

    // Cross-origin scripts must pass the configured credentialed CORS preflight to set this header.
    public static class BrowserWriteGuard implements HandlerInterceptor {
        private static final Set<String> SAFE = Set.of("GET", "HEAD", "OPTIONS");
        @Override
        public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
            if (SAFE.contains(request.getMethod()) || "XMLHttpRequest".equals(request.getHeader("X-Requested-With"))) {
                return true;
            }
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
            return false;
        }
    }
}
