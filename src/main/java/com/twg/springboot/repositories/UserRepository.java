package com.twg.springboot.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.twg.springboot.entites.User;

public interface UserRepository extends JpaRepository<User, Long> {

}
