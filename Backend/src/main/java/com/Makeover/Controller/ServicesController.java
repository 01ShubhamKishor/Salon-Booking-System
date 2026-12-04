package com.Makeover.Controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.Makeover.Entity.Services;
import com.Makeover.Service.ServicesService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ServicesController {

    private final ServicesService servicesService;

    // Customer - Sirf Active wali
    @GetMapping
    public ResponseEntity<List<Services>> getActiveAllservice() {
        return ResponseEntity.ok(servicesService.getAllActiveServices());
    }

    // Admin - Saari
    @GetMapping("/admin/all")
    public ResponseEntity<List<Services>> getAll() {
        return ResponseEntity.ok(servicesService.getAllServices());
    }

    @PostMapping
    public ResponseEntity<Services> create(@RequestBody Services services) {
        return ResponseEntity.status(201).body(servicesService.createService(services));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Services> update(@PathVariable Long id, @RequestBody Services services) {
        return ResponseEntity.ok(servicesService.updateService(id, services));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        servicesService.deleteService(id);
        return ResponseEntity.ok("Service Delete Ho Gayi");
    }

    @PutMapping("/{id}/toggle")
    public ResponseEntity<Services> toggle(@PathVariable Long id) {
        return ResponseEntity.ok(servicesService.toggleActive(id));
    }
}