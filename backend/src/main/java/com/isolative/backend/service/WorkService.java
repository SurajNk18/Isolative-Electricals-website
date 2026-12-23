package com.isolative.backend.service;

import static com.isolative.backend.dto.WorkAction.Kind.*;

import com.isolative.backend.dto.WorkAction;
import com.isolative.backend.dto.WorkEvent;
import com.isolative.backend.entity.EnquiryStatus;
import com.isolative.backend.exception.ConflictException;
import com.isolative.backend.exception.ForbiddenOperationException;
import com.isolative.backend.exception.ResourceNotFoundException;
import com.isolative.backend.exception.ValidationException;
import com.isolative.backend.notification.WorkMail;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import com.isolative.backend.repository.WorkRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class WorkService {
    private final WorkRepository work;
    private final ServiceEnquiryRepository enquiries;
    private final ApplicationEventPublisher events;
    private final WorkMail mail;

    public WorkService(WorkRepository work, ServiceEnquiryRepository enquiries,
                       ApplicationEventPublisher events, WorkMail mail) {
        this.work = work;
        this.enquiries = enquiries;
        this.events = events;
        this.mail = mail;
    }

    public List<WorkEvent> all() { return work.all(); }

    private static void require(boolean valid, String message) {
        if (!valid) throw new ValidationException("invalid-work-action", message);
    }

    @Transactional
    public void record(String id, WorkAction input, Authentication actor) {
        var action = input.action();
        if ((action == INVOICE || action == PAYMENT || action == CANCEL)
            && actor.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_PRIMARY_ADMIN"))) {
            throw new ForbiddenOperationException("primary-required", "Only a primary administrator can record this action.");
        }
        var enquiry = enquiries.findForUpdateByEnquiryId(id)
            .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found"));
        var history = work.history(enquiry.getEnquiryId());
        if (input.revision() != history.size()) {
            throw new ConflictException("stale-work", "This enquiry changed. Refresh before saving again.");
        }
        var last = history.isEmpty() ? null : history.getLast();
        var previous = last == null ? null : last.action();
        var today = LocalDate.now(ZoneId.of("Asia/Kolkata"));
        require(enquiry.getStatus() != EnquiryStatus.CLOSED || previous == DECLINE,
            "Reopen this enquiry before starting work.");
        require((action == QUOTE || action == PAYMENT) == (input.amount() != null), "Check the amount.");
        require((action == QUOTE || action == SCHEDULE || action == INVOICE) == (input.date() != null),
            "Check the date.");
        if (input.date() != null) require(!input.date().isBefore(today) && input.date().getYear() <= 9999,
            "Choose today or a later date in India.");
        require(action == SCHEDULE ? input.engineer() != null && !input.engineer().isBlank()
            : input.engineer() == null, "Check the assigned engineer.");
        boolean allowed = switch (action) {
            case QUOTE -> previous == null || previous == QUOTE || previous == DECLINE;
            case ACCEPT, DECLINE -> previous == QUOTE;
            case SCHEDULE, CANCEL -> previous == ACCEPT || previous == SCHEDULE;
            case COMPLETE -> previous == SCHEDULE;
            case INVOICE -> previous == COMPLETE;
            case PAYMENT -> previous == INVOICE || previous == PAYMENT;
        };
        require(allowed, "This step is unavailable at the current stage.");
        if (action == ACCEPT) require(!last.date().isBefore(today), "Issue a revised quote before accepting.");
        if (action == COMPLETE) require(!last.date().isAfter(today), "Reschedule before recording early completion.");
        boolean close = action == DECLINE || action == CANCEL;
        if (action == PAYMENT) {
            BigDecimal total = history.stream().filter(e -> e.action() == QUOTE)
                .reduce((a,b) -> b).orElseThrow().amount();
            BigDecimal paid = history.stream().filter(e -> e.action() == PAYMENT)
                .map(WorkEvent::amount).reduce(BigDecimal.ZERO, BigDecimal::add);
            require(history.stream().noneMatch(e -> e.action() == PAYMENT && e.detail().equalsIgnoreCase(input.detail().strip())),
                "Payment reference already recorded.");
            int comparison = paid.add(input.amount()).compareTo(total);
            require(comparison <= 0, "Payment exceeds the outstanding balance.");
            close = comparison == 0;
        }
        enquiry.setStatus(close ? EnquiryStatus.CLOSED : EnquiryStatus.QUOTED);
        if (close && enquiry.getFollowUpOn() != null) enquiry.recordFollowUp(null, enquiry.getInternalNote());
        work.append(enquiry.getEnquiryId(), input, actor.getName(), mail.enabled() ? "PENDING" : "OFF");
        if (mail.enabled()) events.publishEvent(new WorkMail.Notice(enquiry.getEnquiryId(),
            input.revision()+1, action.name()));
    }
}
