package com.isolative.backend.security;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.entity.AdminUser;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.security.SecureRandom;
import java.util.Arrays;
import java.util.Date;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    private static final Logger log = LoggerFactory.getLogger(JwtService.class);

    private final AppProperties properties;
    private final Environment environment;
    private Key signingKey;

    public JwtService(AppProperties properties, Environment environment) {
        this.properties = properties;
        this.environment = environment;
    }

    @PostConstruct
    void initKey() {
        String configured = properties.getSecurity().getJwt().getSecret();
        if (configured != null && !configured.trim().isEmpty()) {
            byte[] keyBytes;
            String trimmed = configured.trim();
            try {
                byte[] decoded = Decoders.BASE64.decode(trimmed);
                keyBytes = decoded.length >= 32 ? decoded : trimmed.getBytes(StandardCharsets.UTF_8);
            } catch (Exception ignored) {
                keyBytes = trimmed.getBytes(StandardCharsets.UTF_8);
            }
            if (keyBytes.length < 32) {
                throw new IllegalStateException("JWT_SECRET must be at least 32 bytes (256 bits).");
            }
            this.signingKey = Keys.hmacShaKeyFor(keyBytes);
            return;
        }

        boolean isProd = Arrays.asList(environment.getActiveProfiles()).contains("prod");
        if (isProd) {
            throw new IllegalStateException("JWT_SECRET environment variable must be configured in prod profile.");
        }

        byte[] randomKey = new byte[32];
        new SecureRandom().nextBytes(randomKey);
        this.signingKey = Keys.hmacShaKeyFor(randomKey);
        log.warn("JWT_SECRET is not set; generated ephemeral dev signing key for this session.");
    }

    public String generateToken(AdminUser user) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + properties.getSecurity().getJwt().getExpirationMs());
        return Jwts.builder()
            .setSubject(user.getEmail())
            .claim("uid", user.getId())
            .claim("role", user.getRole().name())
            .setIssuedAt(now)
            .setExpiration(expiry)
            .signWith(signingKey, SignatureAlgorithm.HS256)
            .compact();
    }

    public String extractEmail(String token) {
        return parseClaims(token).getSubject();
    }

    public boolean isTokenValid(String token) {
        try {
            Claims claims = parseClaims(token);
            return claims.getSubject() != null
                && claims.getExpiration() != null
                && claims.getExpiration().after(new Date());
        } catch (Exception ex) {
            return false;
        }
    }

    private Claims parseClaims(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(signingKey)
            .build()
            .parseClaimsJws(token)
            .getBody();
    }
}
