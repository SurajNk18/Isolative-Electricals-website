package com.isolative.backend.controller;

import com.isolative.backend.dto.WorkAction;
import com.isolative.backend.dto.WorkEvent;
import com.isolative.backend.service.WorkService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/work")
@PreAuthorize("hasAnyRole('ADMIN','PRIMARY_ADMIN')")
public class WorkController {
    private final WorkService service;
    public WorkController(WorkService service) { this.service = service; }

    @GetMapping
    public List<WorkEvent> all() { return service.all(); }

    @PostMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void record(@PathVariable String id, @Valid @RequestBody WorkAction input, Authentication actor) {
        service.record(id, input, actor);
    }
}
