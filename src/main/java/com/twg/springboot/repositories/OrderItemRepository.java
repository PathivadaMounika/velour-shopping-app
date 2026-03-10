package com.twg.springboot.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.twg.springboot.entites.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}
