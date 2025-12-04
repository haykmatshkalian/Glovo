package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Category;
import com.HM.footplatform.food_platform.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category createCategory(Category category) {
        return categoryRepository.save(category);
    }

    public Optional<Category> getCategoryById(Long id) {
        return categoryRepository.findById(id);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category updateCategory(Category updatedCategory) {
        Long id = updatedCategory.getCategoryId();
        return categoryRepository.findById(id)
                .map(existing -> {
                    existing.setCategoryName(updatedCategory.getCategoryName());
                    existing.setDescription(updatedCategory.getDescription());
                    return categoryRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }

    public void deleteCategoryById(Long id) {
        categoryRepository.deleteById(id);
    }
}
