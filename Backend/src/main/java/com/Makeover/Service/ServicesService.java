package com.Makeover.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.Makeover.Entity.Category;
import com.Makeover.Entity.Services;
import com.Makeover.Repository.CategoryRepository;
import com.Makeover.Repository.ServiceRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ServicesService {

    private final ServiceRepository servicesRepo;
    private final CategoryRepository categoryRepo;

    public List<Services> getAllActiveServices() {
        return servicesRepo.findByActiveTrue();
    }

    public List<Services> getAllServices() {
        return servicesRepo.findAll();
    }

    public Services createService(Services services) {
        services.setCategory(resolveCategory(services.getCategory()));
        return servicesRepo.save(services);
    }

    public Services updateService(Long id, Services updated) {
        Services existing = servicesRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Service not found: " + id));

        existing.setName(updated.getName());
        existing.setPrice(updated.getPrice());
        existing.setOldPrice(updated.getOldPrice());
        existing.setTime(updated.getTime());
        existing.setTag(updated.getTag());
        existing.setImage(updated.getImage());
        existing.setActive(updated.getActive());

        if (updated.getCategory() != null) {
            existing.setCategory(resolveCategory(updated.getCategory()));
        }
        return servicesRepo.save(existing);
    }

    public void deleteService(Long id) {
        servicesRepo.deleteById(id);
    }

    public Services toggleActive(Long id) {
        Services s = servicesRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Service not found: " + id));
        s.setActive(!Boolean.TRUE.equals(s.getActive()));
        return servicesRepo.save(s);
    }

    private Category resolveCategory(Category incoming) {
        if (incoming == null) {
            throw new RuntimeException("Category select karo!");
        }
        if (incoming.getId() != null) {
            return categoryRepo.findById(incoming.getId())
                .orElseThrow(() -> new RuntimeException("Category not found id=" + incoming.getId()));
        }
        if (incoming.getName() != null && !incoming.getName().isBlank()) {
            String wanted = incoming.getName().trim();
            return categoryRepo.findAll().stream()
                .filter(c -> c.getName() != null && c.getName().equalsIgnoreCase(wanted))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Category not found name=" + wanted));
        }
        throw new RuntimeException("Category ka ID ya Naam nahi aaya!");
    }
}