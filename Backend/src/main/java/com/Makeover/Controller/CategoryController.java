package com.Makeover.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Makeover.Entity.Category;
import com.Makeover.Repository.CategoryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    // 1. ADMIN - Saari Category ki List
    // GET - http://localhost:8080/api/categories
    @GetMapping
    public ResponseEntity<List<Category>> list() {
        List<Category> categories = categoryService.getAllCategories();
        return ResponseEntity.ok(categories); // 200 OK + data
    }

    // 2. DASHBOARD - Sirf Active Category
    // GET - http://localhost:8080/api/categories/active
    @GetMapping("/active")
    public ResponseEntity<List<Category>> home() {
        List<Category> categories = categoryService.getActiveCategories();
        return ResponseEntity.ok(categories);
    }

    // 3. Ek Category by Id
    // GET - http://localhost:8080/api/categories/1
    @GetMapping("/{id}")
    public ResponseEntity<Category> getOne(@PathVariable Long id) {
        Category category = categoryService.getById(id);
        return ResponseEntity.ok(category);
    }

    // 4. Nayi Category Add Karna
    // POST - http://localhost:8080/api/categories
    @PostMapping
    public ResponseEntity<Category> add(@RequestBody Category category) {
        Category saved = categoryService.CreateCategory(category);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved); // 201 Created
    }

    // 5. Category Delete Karna
    // DELETE - http://localhost:8080/api/categories/1
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok("Category Delete Ho Gayi id: " + id);
    }

    // 6. Active / Inactive Karna
    // PATCH - http://localhost:8080/api/categories/1/toggle
    @PutMapping("/{id}/toggle")
    public ResponseEntity<Category> toggle(@PathVariable Long id) {
        Category c = categoryService.getById(id);
        c.setActive(c.getActive() == null || !c.getActive());
        Category updated = categoryService.CreateCategory(c);
        return ResponseEntity.ok(updated);
    }
}