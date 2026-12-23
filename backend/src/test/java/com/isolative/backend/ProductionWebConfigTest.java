package com.isolative.backend;

import static org.assertj.core.api.Assertions.*;
import com.isolative.backend.config.AppProperties;
import com.isolative.backend.config.ProductionWebConfig;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class ProductionWebConfigTest {
    @Test
    void browserWritesRequireCustomHeader() {
        var guard = new ProductionWebConfig.BrowserWriteGuard();
        var req = new MockHttpServletRequest("POST", "/api/v1/admin/work/id");
        var response = new MockHttpServletResponse();
        assertThat(guard.preHandle(req, response, this)).isFalse();
        assertThat(response.getStatus()).isEqualTo(403);
        req.addHeader("X-Requested-With", "XMLHttpRequest");
        assertThat(guard.preHandle(req, new MockHttpServletResponse(), this)).isTrue();
    }

    @Test
    void rejectsWildcardAndInsecureCookies() {
        AppProperties cfg = new AppProperties();
        cfg.getTurnstile().setEnabled(true);
        cfg.getTurnstile().setSecretKey("test");
        cfg.getTurnstile().setAllowedHostnames(List.of("example.org"));
        cfg.getSecurity().getJwt().setCookieSecure(true);
        cfg.getCors().setAllowedOrigins(List.of("*"));
        assertThatThrownBy(() -> new ProductionWebConfig(cfg)).isInstanceOf(IllegalStateException.class);
        cfg.getCors().setAllowedOrigins(List.of("https://example.org"));
        assertThatCode(() -> new ProductionWebConfig(cfg)).doesNotThrowAnyException();
        cfg.getSecurity().getJwt().setCookieSecure(false);
        assertThatThrownBy(() -> new ProductionWebConfig(cfg)).isInstanceOf(IllegalStateException.class);
    }
}
