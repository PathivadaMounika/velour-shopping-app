package com.twg.springboot.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.twg.springboot.entites.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

}
