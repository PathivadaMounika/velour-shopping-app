package com.twg.springboot.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;
import java.util.*;

import com.twg.springboot.entites.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
	List<Product> findByNameContainingIgnoreCase(String keyword);
	
	List<Product> findByCategoryId(Long categoryId);
}
