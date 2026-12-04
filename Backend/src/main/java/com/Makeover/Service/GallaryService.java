package com.Makeover.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.Makeover.Entity.Gallary;
import com.Makeover.Repository.GallaryRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class GallaryService {

    private final GallaryRepository gallaryRepository;

    // Admin - Saari Gallery (Active + Inactive)
    public List<Gallary> getAllGallaries() {
        return gallaryRepository.findAll();
    }

    // Homepage - Sirf ACTIVE wali
    public List<Gallary> getAllActiveGallaries() {
        return gallaryRepository.findByActiveTrue();
    }

    public Gallary addImage(Gallary gallary) {
        if (gallary.getUrl() == null || gallary.getUrl().trim().isEmpty()) {
            throw new RuntimeException("Image URL daalo pehle");
        }
        if (gallary.getActive() == null) {
            gallary.setActive(true);
        }
        return gallaryRepository.save(gallary);
    }

    public Gallary updateImage(Long id, Gallary gallary) {
        Gallary old = gallaryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Gallery nahi mili"));

        if (gallary.getUrl() != null && !gallary.getUrl().trim().isEmpty()) {
            old.setUrl(gallary.getUrl());
        }
      
        if (gallary.getActive() != null) {
            old.setActive(gallary.getActive());
        }
        return gallaryRepository.save(old);
    }

    public void deleteImage(Long id) {
        if (!gallaryRepository.existsById(id)) {
            throw new RuntimeException("Gallery nahi mili");
        }
        gallaryRepository.deleteById(id);
    }

    public Gallary toggleActive(Long id) {
        Gallary g = gallaryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Photo nahi mili"));
        g.setActive(!g.getActive());
        return gallaryRepository.save(g);
    }
}