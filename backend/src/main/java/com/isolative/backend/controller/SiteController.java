package com.isolative.backend.controller;

import com.isolative.backend.exception.ResourceNotFoundException;
import com.isolative.backend.exception.ValidationException;
import com.isolative.backend.service.SiteService;
import com.isolative.backend.service.SiteService.Publication;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Map;
import java.util.UUID;
import javax.imageio.ImageIO;
import javax.imageio.stream.MemoryCacheImageInputStream;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class SiteController {
    private final SiteService site;
    private final JdbcTemplate db;
    public SiteController(SiteService site, JdbcTemplate db) {
        this.site = site;
        this.db = db;
    }

    @GetMapping("/site")
    public ResponseEntity<Publication> read(@RequestParam(defaultValue = "-1") long after) {
        var publication = site.read(after);
        if (publication == null) return ResponseEntity.noContent().cacheControl(CacheControl.noStore()).build();
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(publication);
    }

    @PatchMapping("/admin/site")
    @PreAuthorize("hasAnyRole('ADMIN','PRIMARY_ADMIN')")
    public Publication publish(@RequestBody Publication publication, Authentication user) {
        return site.publish(publication, user.getName());
    }

    @PostMapping(value="/admin/site/images", consumes={MediaType.IMAGE_JPEG_VALUE,MediaType.IMAGE_PNG_VALUE})
    @PreAuthorize("hasAnyRole('ADMIN','PRIMARY_ADMIN')")
    public Map<String,String> upload(jakarta.servlet.http.HttpServletRequest request) throws IOException {
        var bytes = request.getInputStream().readNBytes(3_000_001);
        var invalid = new ValidationException("image","Choose a valid PNG or JPEG under 3 MB and 4096 × 4096 pixels.");
        if (bytes.length > 3_000_000) throw invalid;
        var output = new ByteArrayOutputStream();
        try (var stream = new MemoryCacheImageInputStream(new ByteArrayInputStream(bytes))) {
            var readers = ImageIO.getImageReaders(stream);
            if (!readers.hasNext()) throw invalid;
            var reader = readers.next();
            try {
                String type = reader.getFormatName();
                boolean png = "PNG".equalsIgnoreCase(type);
                if (!png && !"JPEG".equalsIgnoreCase(type)) throw invalid;
                reader.setInput(stream);
                if (reader.getWidth(0)>4096 || reader.getHeight(0)>4096) throw invalid;
                BufferedImage image = reader.read(0);
                if (!ImageIO.write(image,png ? "png" : "jpg",output) || output.size()>4_000_000) throw invalid;
            } finally {
                reader.dispose();
            }
        } catch (IOException | IllegalArgumentException e) { throw invalid; }
        String id = UUID.randomUUID().toString();
        db.update("INSERT INTO site_image(image_id,pixels) VALUES (?,?)",id,output.toByteArray());
        return Map.of("url","/api/v1/site/images/"+id);
    }

    @GetMapping("/site/images/{id}")
    public ResponseEntity<byte[]> image(@PathVariable String id) {
        byte[] pixels = db.query("SELECT pixels FROM site_image WHERE image_id=?",
            rs -> { return rs.next() ? rs.getBytes(1) : null; }, id);
        if (pixels == null) throw new ResourceNotFoundException("Image not found");
        return ResponseEntity.ok().cacheControl(CacheControl.maxAge(java.time.Duration.ofDays(30)).cachePublic())
            .contentType(pixels[0] == (byte)0x89 ? MediaType.IMAGE_PNG : MediaType.IMAGE_JPEG).body(pixels);
    }
}
