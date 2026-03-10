package com.twg.springboot.repositories;



import org.springframework.data.jpa.repository.JpaRepository;


import com.twg.springboot.entites.Cart;


public interface CartRepository extends JpaRepository<Cart, Long> {
	Cart findByUserId(Long userId);
}
