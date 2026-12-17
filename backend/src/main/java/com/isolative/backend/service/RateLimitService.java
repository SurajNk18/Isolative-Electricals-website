package com.isolative.backend.service;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.exception.RateLimitExceededException;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Deque;
import java.util.Locale;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;
import org.springframework.stereotype.Service;

@Service
public class RateLimitService {

    private static final ZoneId IST_ZONE = ZoneId.of("Asia/Kolkata");
    private static final DateTimeFormatter DAY_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    private final AppProperties properties;
    private final ConcurrentHashMap<String, Deque<Instant>> senderWindows = new ConcurrentHashMap<>();
    private final Deque<Instant> hourlyEvents = new ConcurrentLinkedDeque<>();
    private volatile String currentDayKey = "";
    private int dailyCount = 0;

    public RateLimitService(AppProperties properties) {
        this.properties = properties;
    }

    public synchronized void checkAndConsume(String senderEmail) {
        AppProperties.RateLimit limits = properties.getRateLimit();
        Instant now = Instant.now();

        String normalizedEmail = senderEmail.trim().toLowerCase(Locale.ROOT);
        Deque<Instant> senderQueue = senderWindows.computeIfAbsent(normalizedEmail, k -> new ConcurrentLinkedDeque<>());
        pruneOlderThan(senderQueue, now.minus(Duration.ofMinutes(15)));
        if (senderQueue.size() >= limits.getPerSender15m()) {
            throw new RateLimitExceededException(
                "sender-cooldown-exceeded",
                "Too many submissions from this email address. Please wait a few minutes before submitting again."
            );
        }

        pruneOlderThan(hourlyEvents, now.minus(Duration.ofHours(1)));
        if (hourlyEvents.size() >= limits.getGlobalPerHour()) {
            throw new RateLimitExceededException(
                "hourly-burst-limit-exceeded",
                "Our enquiry system is experiencing high volume. Please try again shortly."
            );
        }

        String todayKey = DAY_FORMATTER.format(now.atZone(IST_ZONE));
        if (!todayKey.equals(currentDayKey)) {
            currentDayKey = todayKey;
            dailyCount = 0;
        }
        if (dailyCount >= limits.getGlobalPerDay()) {
            throw new RateLimitExceededException(
                "daily-safety-cap-exceeded",
                "Daily online submission capacity has been reached. Please contact us directly by phone or email."
            );
        }

        senderQueue.addLast(now);
        hourlyEvents.addLast(now);
        dailyCount++;
    }

    private void pruneOlderThan(Deque<Instant> queue, Instant threshold) {
        while (!queue.isEmpty()) {
            Instant head = queue.peekFirst();
            if (head != null && head.isBefore(threshold)) {
                queue.pollFirst();
            } else {
                break;
            }
        }
    }
}
