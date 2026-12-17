package com.isolative.backend.service;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.entity.AdminRole;
import com.isolative.backend.entity.AdminUser;
import com.isolative.backend.repository.AdminUserRepository;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class AdminBootstrapInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapInitializer.class);

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppProperties properties;

    public AdminBootstrapInitializer(
        AdminUserRepository adminUserRepository,
        PasswordEncoder passwordEncoder,
        AppProperties properties
    ) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.properties = properties;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        AppProperties.Security.AdminBootstrap cfg = properties.getSecurity().getAdminBootstrap();
        String email = cfg.getEmail() != null ? cfg.getEmail().trim().toLowerCase(Locale.ROOT) : "";
        String rawPassword = cfg.getPassword() != null ? cfg.getPassword() : "";

        if (email.isEmpty()) {
            return;
        }
        if (adminUserRepository.existsByEmailIgnoreCase(email)) {
            return;
        }
        if (rawPassword.isBlank()) {
            log.warn(
                "Primary admin ({}) does not exist yet and ADMIN_BOOTSTRAP_PASSWORD is not set; skipping bootstrap creation.",
                email
            );
            return;
        }

        AdminUser primary = new AdminUser();
        primary.setEmail(email);
        primary.setDisplayName(
            cfg.getDisplayName() != null && !cfg.getDisplayName().isBlank()
                ? cfg.getDisplayName().trim()
                : "Primary Administrator"
        );
        primary.setPasswordHash(passwordEncoder.encode(rawPassword));
        primary.setRole(AdminRole.PRIMARY_ADMIN);
        primary.setEnabled(true);
        adminUserRepository.save(primary);

        log.info("Bootstrapped primary administrator account: {}", email);
    }
}
