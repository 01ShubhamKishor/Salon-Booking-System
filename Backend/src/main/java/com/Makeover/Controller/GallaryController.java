package com.Makeover.Controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.Makeover.Entity.Gallary;
import com.Makeover.Service.GallaryService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/gallery")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class GallaryController {

    private final GallaryService gallaryService;

    // ✅ Homepage - Sirf ACTIVE wali
    // GET - http://localhost:8050/api/gallery/active
    @GetMapping("/active")
    public ResponseEntity<List<Gallary>> getAllActiveGallary() {
        return ResponseEntity.ok(gallaryService.getAllActiveGallaries());
    }

    // ✅ Admin - Saari Gallery
    // GET - http://localhost:8050/api/gallery
    @GetMapping
    public ResponseEntity<List<Gallary>> getAll() {
        return ResponseEntity.ok(gallaryService.getAllGallaries());
    }

    // Admin - Nayi Image Add
    // POST - http://localhost:8050/api/gallery
    @PostMapping
    public ResponseEntity<Gallary> add(@RequestBody Gallary gallary) {
        return ResponseEntity.status(201).body(gallaryService.addImage(gallary));
    }

    // Admin - Image Update
    // PUT - http://localhost:8050/api/gallery/1
    @PutMapping("/{id}")
    public ResponseEntity<Gallary> update(@PathVariable Long id, @RequestBody Gallary gallary) {
        return ResponseEntity.ok(gallaryService.updateImage(id, gallary));
    }

    // Admin - Active / Inactive Toggle
    // PATCH - http://localhost:8050/api/gallery/1/toggle
    @PutMapping("/{id}/toggle")
    public ResponseEntity<Gallary> toggle(@PathVariable Long id) {
        return ResponseEntity.ok(gallaryService.toggleActive(id));
    }

    // Admin - Image Delete
    // DELETE - http://localhost:8050/api/gallery/1
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        gallaryService.deleteImage(id);
        return ResponseEntity.ok("Image Delete Ho Gayi");
    }
}