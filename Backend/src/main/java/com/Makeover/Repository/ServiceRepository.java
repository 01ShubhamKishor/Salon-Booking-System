package com.Makeover.Repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.Makeover.Entity.Services;

public interface ServiceRepository extends JpaRepository<Services, Long> {
    List<Services> findByActiveTrue();
    Services findByName(String name);
}