package com.isolative.backend.repository;

import com.isolative.backend.dto.WorkAction;
import com.isolative.backend.dto.WorkEvent;
import java.time.LocalDate;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class WorkRepository {
    private final JdbcTemplate db;
    public WorkRepository(JdbcTemplate db) { this.db = db; }

    private static final RowMapper<WorkEvent> ROW = (r, i) -> new WorkEvent(
        r.getString("enquiry_id"), r.getInt("revision"), WorkAction.Kind.valueOf(r.getString("action_name")),
        r.getString("actor"), r.getTimestamp("recorded_at").toInstant(), r.getString("detail"),
        r.getBigDecimal("amount"), r.getObject("event_date", LocalDate.class),
        r.getString("engineer"), r.getString("mail_state"));

    public List<WorkEvent> all() {
        return db.query("SELECT * FROM service_activity ORDER BY enquiry_id, revision", ROW);
    }

    public List<WorkEvent> history(String id) {
        return db.query("SELECT * FROM service_activity WHERE enquiry_id=? ORDER BY revision", ROW, id);
    }

    public void append(String id, WorkAction input, String actor, String mailState) {
        db.update("""
            INSERT INTO service_activity
            (enquiry_id, revision, action_name, actor, detail, amount, event_date, engineer, mail_state)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, id, input.revision()+1, input.action().name(), actor, input.detail().strip(),
            input.amount(), input.date(), input.engineer() == null ? null : input.engineer().strip(), mailState);
    }

    public void delivery(String id, int revision, String state) {
        db.update("UPDATE service_activity SET mail_state=? WHERE enquiry_id=? AND revision=?", state, id, revision);
    }
}
