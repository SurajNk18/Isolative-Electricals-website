package com.isolative.backend.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.isolative.backend.config.AppProperties;
import com.isolative.backend.exception.CaptchaVerificationException;
import java.util.List;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

@Service
public class TurnstileVerificationService {

    private static final Logger log = LoggerFactory.getLogger(TurnstileVerificationService.class);

    private final AppProperties properties;
    private final RestClient restClient;

    public TurnstileVerificationService(AppProperties properties, RestClient.Builder restClientBuilder) {
        this.properties = properties;
        this.restClient = restClientBuilder.build();
    }

    public void verify(String captchaToken) {
        AppProperties.Turnstile cfg = properties.getTurnstile();
        if (!cfg.isEnabled()) {
            return;
        }

        String secretKey = cfg.getSecretKey() != null ? cfg.getSecretKey().trim() : "";
        if (secretKey.isEmpty()) {
            log.error("Turnstile verification is enabled, but TURNSTILE_SECRET_KEY is missing.");
            throw new CaptchaVerificationException(
                "captcha-configuration-missing",
                "Security verification is temporarily unavailable. Please try again later."
            );
        }

        if (captchaToken == null || captchaToken.trim().length() < 10 || captchaToken.length() > 4096) {
            throw new CaptchaVerificationException(
                "missing-or-invalid-captcha-token",
                "Please complete the security verification check before submitting."
            );
        }

        MultiValueMap<String, String> formBody = new LinkedMultiValueMap<>();
        formBody.add("secret", secretKey);
        formBody.add("response", captchaToken.trim());

        TurnstileSiteVerifyResponse response;
        try {
            response = restClient.post()
                .uri(cfg.getVerifyUrl())
                .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                .body(formBody)
                .retrieve()
                .body(TurnstileSiteVerifyResponse.class);
        } catch (Exception ex) {
            log.warn("Turnstile upstream verification call failed: {}", ex.getMessage());
            throw new CaptchaVerificationException(
                "captcha-upstream-error",
                "Unable to verify security check right now. Please try again."
            );
        }

        if (response == null || !Boolean.TRUE.equals(response.success())) {
            throw new CaptchaVerificationException(
                "captcha-challenge-failed",
                "Security verification failed or expired. Please complete the check again."
            );
        }

        List<String> allowedHosts = cfg.getAllowedHostnames();
        if (allowedHosts != null && !allowedHosts.isEmpty()) {
            String host = response.hostname() == null ? "" : response.hostname().trim().toLowerCase(Locale.ROOT);
            boolean permitted = allowedHosts.stream()
                .filter(h -> h != null && !h.isBlank())
                .map(h -> h.trim().toLowerCase(Locale.ROOT))
                .anyMatch(host::equals);
            if (!permitted) {
                throw new CaptchaVerificationException(
                    "hostname-mismatch",
                    "Verification check originated from an unauthorized hostname."
                );
            }
        }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record TurnstileSiteVerifyResponse(Boolean success, String hostname) {
    }
}
