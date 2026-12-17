package com.isolative.backend.security;

import com.isolative.backend.entity.AdminUser;
import com.isolative.backend.repository.AdminUserRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminUserDetailsService implements UserDetailsService {

    private final AdminUserRepository adminUserRepository;

    public AdminUserDetailsService(AdminUserRepository adminUserRepository) {
        this.adminUserRepository = adminUserRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        AdminUser admin = adminUserRepository.findByEmailIgnoreCase(email != null ? email.trim() : "")
            .orElseThrow(() -> new UsernameNotFoundException("Admin account not found."));

        return User.withUsername(admin.getEmail())
            .password(admin.getPasswordHash())
            .roles(admin.getRole().name())
            .disabled(!admin.isEnabled())
            .build();
    }
}
