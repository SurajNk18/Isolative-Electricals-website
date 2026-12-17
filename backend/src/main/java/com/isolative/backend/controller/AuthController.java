package com.isolative.backend.controller;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.dto.AuthLoginRequest;
import com.isolative.backend.dto.AuthUserResponse;
import com.isolative.backend.entity.AdminUser;
import com.isolative.backend.mapper.AdminUserMapper;
import com.isolative.backend.repository.AdminUserRepository;
import com.isolative.backend.security.JwtService;
import com.isolative.backend.service.AdminUserService;
import jakarta.validation.Valid;
import java.time.Duration;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final AdminUserRepository adminUserRepository;
    private final AdminUserService adminUserService;
    private final AdminUserMapper adminUserMapper;
    private final JwtService jwtService;
    private final AppProperties properties;

    public AuthController(
        AuthenticationManager authenticationManager,
        AdminUserRepository adminUserRepository,
        AdminUserService adminUserService,
        AdminUserMapper adminUserMapper,
        JwtService jwtService,
        AppProperties properties
    ) {
        this.authenticationManager = authenticationManager;
        this.adminUserRepository = adminUserRepository;
        this.adminUserService = adminUserService;
        this.adminUserMapper = adminUserMapper;
        this.jwtService = jwtService;
        this.properties = properties;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthUserResponse> login(@Valid @RequestBody AuthLoginRequest request) {
        String cleanEmail = request.email().trim().toLowerCase();
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(cleanEmail, request.password())
        );

        AdminUser admin = adminUserRepository.findByEmailIgnoreCase(authentication.getName())
            .orElseThrow(() -> new BadCredentialsException("Invalid credentials."));

        String token = jwtService.generateToken(admin);
        ResponseCookie cookie = ResponseCookie.from(properties.getSecurity().getJwt().getCookieName(), token)
            .httpOnly(true)
            .secure(properties.getSecurity().getJwt().isCookieSecure())
            .path("/")
            .sameSite("Lax")
            .maxAge(Duration.ofMillis(properties.getSecurity().getJwt().getExpirationMs()))
            .build();

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(adminUserMapper.toAuthResponse(admin));
    }

    @GetMapping("/me")
    public ResponseEntity<AuthUserResponse> me(Authentication authentication) {
        return ResponseEntity.ok(adminUserService.getAuthenticatedProfile(authentication.getName()));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        ResponseCookie cleared = ResponseCookie.from(properties.getSecurity().getJwt().getCookieName(), "")
            .httpOnly(true)
            .secure(properties.getSecurity().getJwt().isCookieSecure())
            .path("/")
            .sameSite("Lax")
            .maxAge(0)
            .build();

        return ResponseEntity.noContent()
            .header(HttpHeaders.SET_COOKIE, cleared.toString())
            .build();
    }
}
