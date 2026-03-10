package com.twg.springboot.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.twg.springboot.Service.CategoryService;
import com.twg.springboot.entites.Category;

@RestController
@RequestMapping("/api/categories")

public class CategoryController {
	    @Autowired
	    private CategoryService categoryService;

	    @PostMapping
	    public Category createCategory(@RequestBody Category category) {
	        return categoryService.createCategory(category);
	    }

	    @GetMapping
	    public List<Category> getAllCategories() {
	        return categoryService.getAllCategories();
	    }

	    @GetMapping("/{id}")
	    public Category getCategory(@PathVariable Long id) {
	        return categoryService.getCategoryById(id);
	    }

	    @DeleteMapping("/{id}")
	    public String deleteCategory(@PathVariable Long id) {
	        categoryService.deleteCategory(id);
	        return "Category deleted successfully";
	    }
}
