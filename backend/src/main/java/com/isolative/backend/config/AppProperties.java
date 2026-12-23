package com.isolative.backend.config;

import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private final Cors cors = new Cors();
    private final Security security = new Security();
    private final Turnstile turnstile = new Turnstile();
    private final RateLimit rateLimit = new RateLimit();
    private final Notification notification = new Notification();

    public Cors getCors() {
        return cors;
    }

    public Security getSecurity() {
        return security;
    }

    public Turnstile getTurnstile() {
        return turnstile;
    }

    public RateLimit getRateLimit() {
        return rateLimit;
    }

    public Notification getNotification() {
        return notification;
    }

    public static class Cors {
        private List<String> allowedOrigins = new ArrayList<>(
            List.of("http://localhost:3000", "http://127.0.0.1:3000")
        );

        public List<String> getAllowedOrigins() {
            return allowedOrigins;
        }

        public void setAllowedOrigins(List<String> allowedOrigins) {
            this.allowedOrigins = allowedOrigins;
        }
    }

    public static class Security {
        private final Jwt jwt = new Jwt();
        private final AdminBootstrap adminBootstrap = new AdminBootstrap();

        public Jwt getJwt() {
            return jwt;
        }

        public AdminBootstrap getAdminBootstrap() {
            return adminBootstrap;
        }

        public static class Jwt {
            private String secret = "";
            private long expirationMs = 28800000L;
            private String cookieName = "iepl_admin_token";
            private boolean cookieSecure = false;

            public String getSecret() {
                return secret;
            }

            public void setSecret(String secret) {
                this.secret = secret;
            }

            public long getExpirationMs() {
                return expirationMs;
            }

            public void setExpirationMs(long expirationMs) {
                this.expirationMs = expirationMs;
            }

            public String getCookieName() {
                return cookieName;
            }

            public void setCookieName(String cookieName) {
                this.cookieName = cookieName;
            }

            public boolean isCookieSecure() {
                return cookieSecure;
            }

            public void setCookieSecure(boolean cookieSecure) {
                this.cookieSecure = cookieSecure;
            }
        }

        public static class AdminBootstrap {
            private String email = "rajeshwarigauri733@gmail.com";
            private String password = "Password@123";
            private String displayName = "Primary Administrator";

            public String getEmail() {
                return email;
            }

            public void setEmail(String email) {
                this.email = email;
            }

            public String getPassword() {
                return password;
            }

            public void setPassword(String password) {
                this.password = password;
            }

            public String getDisplayName() {
                return displayName;
            }

            public void setDisplayName(String displayName) {
                this.displayName = displayName;
            }
        }
    }

    public static class Turnstile {
        private boolean enabled = true;
        private String secretKey = "";
        private String verifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
        private List<String> allowedHostnames = new ArrayList<>();

        public boolean isEnabled() {
            return enabled;
        }

        public void setEnabled(boolean enabled) {
            this.enabled = enabled;
        }

        public String getSecretKey() {
            return secretKey;
        }

        public void setSecretKey(String secretKey) {
            this.secretKey = secretKey;
        }

        public String getVerifyUrl() {
            return verifyUrl;
        }

        public void setVerifyUrl(String verifyUrl) {
            this.verifyUrl = verifyUrl;
        }

        public List<String> getAllowedHostnames() {
            return allowedHostnames;
        }

        public void setAllowedHostnames(List<String> allowedHostnames) {
            this.allowedHostnames = allowedHostnames;
        }
    }

    public static class RateLimit {
        private int perSender15m = 2;
        private int globalPerHour = 30;
        private int globalPerDay = 200;

        public int getPerSender15m() {
            return perSender15m;
        }

        public void setPerSender15m(int perSender15m) {
            this.perSender15m = perSender15m;
        }

        public int getGlobalPerHour() {
            return globalPerHour;
        }

        public void setGlobalPerHour(int globalPerHour) {
            this.globalPerHour = globalPerHour;
        }

        public int getGlobalPerDay() {
            return globalPerDay;
        }

        public void setGlobalPerDay(int globalPerDay) {
            this.globalPerDay = globalPerDay;
        }
    }

    public static class Notification {
        private boolean enabled = true;
        private String recipientEmail = "hr.isolative@gmail.com";
        private String fromName = "Isolative Electricals Website";
        private String frontendAdminPath = "/admin";

        public boolean isEnabled() {
            return enabled;
        }

        public void setEnabled(boolean enabled) {
            this.enabled = enabled;
        }

        public String getRecipientEmail() {
            return recipientEmail;
        }

        public void setRecipientEmail(String recipientEmail) {
            this.recipientEmail = recipientEmail;
        }

        public String getFromName() {
            return fromName;
        }

        public void setFromName(String fromName) {
            this.fromName = fromName;
        }

        public String getFrontendAdminPath() {
            return frontendAdminPath;
        }

        public void setFrontendAdminPath(String frontendAdminPath) {
            this.frontendAdminPath = frontendAdminPath;
        }
    }
}
