package com.isolative.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.isolative.backend.exception.ConflictException;
import com.isolative.backend.exception.ValidationException;
import java.io.IOException;
import java.net.URI;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SiteService {
    public record Publication(long revision, JsonNode content) {}
    private final JsonNode defaults;
    private final JdbcTemplate db;
    private final ObjectMapper mapper;
    private static final Set<String> IMAGES = Set.of("image","imageUrl","logoUrl","customLogoUrl");

    public SiteService(JdbcTemplate db, ObjectMapper mapper) throws IOException {
        this.db = db;
        this.mapper = mapper;
        try (var input = new ClassPathResource("site.json").getInputStream()) {
            defaults = mapper.readTree(input);
        }
    }

    public Publication read(long after) {
        return db.query("SELECT revision,document FROM site_publication WHERE singleton_id=1 AND revision<>?",
            rs -> {
                if (!rs.next()) return null;
                String json = rs.getString(2);
                try {
                    return new Publication(rs.getLong(1), json == null ? defaults : mapper.readTree(json));
                } catch (IOException e) {
                    throw new IllegalStateException("Cannot read published content", e);
                }
            }, after);
    }

    @Transactional
    public Publication publish(Publication input, String actor) {
        var doc = input.content();
        require(doc != null && doc.toString().length() <= 800000, "Website content is missing or too large.");
        validate(doc, defaults, "", "");
        unique(doc, "CAREER_OPENINGS", "position", 150);
        unique(doc, "SERVICES_LIST", "title", 200);
        for (var service : doc.get("SERVICES_LIST")) {
            require(has(doc,"FILTER_TABS","id",service.path("category").asText())
                && !"all".equals(service.path("category").asText()), "Choose a valid service category.");
        }
        if (db.update("""
            UPDATE site_publication SET revision=revision+1, document=?, published_by=?, published_at=CURRENT_TIMESTAMP
            WHERE singleton_id=1 AND revision=?
            """, doc.toString(), actor, input.revision()) != 1) {
            throw new ConflictException("stale-site", "Someone published changes. Reload the latest content before editing.");
        }
        return new Publication(input.revision()+1, doc);
    }

    private static void unique(JsonNode doc, String group, String field, int limit) {
        Set<String> values = new HashSet<>();
        for (var item : doc.get(group)) {
            String value = item.get(field).asText();
            require(value.equals(value.strip()) && value.length() >= 2 && value.length() <= limit
                && !value.matches("(?s).*\\p{Cntrl}.*") && values.add(value.toLowerCase(Locale.ROOT)),
                "Each " + field + " must be unique, trimmed and 2–" + limit + " characters.");
        }
    }

    private static void require(boolean ok, String message) {
        if (!ok) throw new ValidationException("invalid-content",message);
    }

    private void validate(JsonNode value, JsonNode model, String key, String parent) {
        require(value != null && value.getNodeType() == model.getNodeType(), "Invalid field: " + key);
        if (model.isObject()) {
            require(value.size() == model.size(), "Unexpected fields in " + key);
            model.fieldNames().forEachRemaining(name -> validate(value.get(name),model.get(name),name,key));
        } else if (model.isArray()) {
            require(value.size() <= 500, "Too many entries in " + key);
            Set<String> ids = new HashSet<>();
            for (var row : value) {
                validate(row,model.get(0),key,parent);
                if (row.has("id")) {
                    String id = row.path("id").asText();
                    require(id.matches("[a-zA-Z0-9_-]{1,100}") && ids.add(id), "Invalid or duplicate ID in " + key);
                }
            }
        } else if (model.isTextual()) {
            String text = value.textValue();
            require(text.length() <= 8000, "Field too long: " + key);
            if ("PAGE_IMAGES".equals(parent) || IMAGES.contains(key)) {
                require(text.isEmpty() || (text.matches("/assets/[a-zA-Z0-9_./-]+\\.(png|webp|jpg|jpeg|avif)") && !text.contains(".."))
                    || text.matches("/api/v1/site/images/[a-f0-9-]{36}"), "Use an uploaded image for " + key);
            }
            if (key.equals("path")) require(text.matches("/[a-z0-9/-]*") && !text.contains("//"), "Choose an internal page.");
            if (key.equals("linkedInUrl") || key.equals("mapsUrl")) {
                try {
                    var uri = URI.create(text);
                    require(text.isEmpty() || ("https".equals(uri.getScheme()) && uri.getHost()!=null
                        && uri.getUserInfo()==null), "Use an HTTPS address.");
                } catch (IllegalArgumentException e) {
                    throw new ValidationException("invalid-link","Invalid web address.");
                }
            }
            if (key.startsWith("email") && !text.isEmpty()) {
                require(text.matches("[A-Za-z0-9._+%-]+@[a-zA-Z0-9.-]+\\.[A-Za-z]{2,}"),"Check the contact email.");
            }
        }
    }

    private static boolean has(JsonNode doc, String group, String field, String value) {
        for (var item : doc.path(group)) if (item.path(field).asText().equals(value)) return true;
        return false;
    }

    public void checkOpening(String position) {
        if (!has(read(-1).content(),"CAREER_OPENINGS","position",position)) {
            throw new ConflictException("opening-closed","This opening has changed. Please refresh the careers page.");
        }
    }
}
