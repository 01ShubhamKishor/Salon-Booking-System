package com.Makeover.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Makeover.Entity.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long> {
	
	 Optional<Admin> findByUserName(String userName);

}
