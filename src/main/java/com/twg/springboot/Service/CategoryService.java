package com.twg.springboot.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.twg.springboot.entites.Category;
import com.twg.springboot.repositories.CategoryRepository;

@Service
public class CategoryService {
	
	@Autowired
	CategoryRepository  categoryRepository;
      
	public Category createCategory(Category category) {
		 return categoryRepository.save(category);
	}
	 
	public List<Category> getAllCategories(){
		return categoryRepository.findAll();
	}
	
	public Category getCategoryById(Long id) {
		 return categoryRepository.findById(id)
	                .orElseThrow(() -> new RuntimeException("Category not found"));
	}
	
	public void deleteCategory(Long id) {
		categoryRepository.deleteById(id);
	}
	
	
}
