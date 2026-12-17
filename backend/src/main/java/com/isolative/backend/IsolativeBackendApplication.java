package com.isolative.backend;

import com.isolative.backend.config.AppProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(AppProperties.class)
public class IsolativeBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(IsolativeBackendApplication.class, args);
    }
}
