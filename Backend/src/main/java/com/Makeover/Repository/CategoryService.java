package com.Makeover.Repository;
import java.util.List;

import org.springframework.stereotype.Service;
import com.Makeover.Entity.Category;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
   
    
    
    public Category CreateCategory(Category category) {
        
        if (category.getId() == null && categoryRepository.existsByName(category.getName())) {
            throw new RuntimeException("Ye Category pehle se hai!");
        }
        if (category.getActive() == null) {
            category.setActive(true);
        }
        return categoryRepository.save(category);
    }
   
    public List<Category> getActiveCategories() {
        return categoryRepository.findByActiveTrue();
    }

  
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getById(Long id) {
        return categoryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Category nahi mili id: " + id));
    }
    


    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }
}
