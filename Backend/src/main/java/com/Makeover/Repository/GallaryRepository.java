package com.Makeover.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Makeover.Entity.Gallary;

public interface GallaryRepository extends JpaRepository<Gallary, Long>{
	
	List<Gallary> findByActiveTrue();

}
