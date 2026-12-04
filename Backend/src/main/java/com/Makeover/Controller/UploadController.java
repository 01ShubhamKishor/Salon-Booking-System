package com.Makeover.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

import jakarta.annotation.PostConstruct;

@RestController
@RequestMapping("/api/upload")
@CrossOrigin(origins = "*")
public class UploadController {

    @Value("${cloudinary.cloud-name}")
    private String cloudName;

    @Value("${cloudinary.api-key}")
    private String apiKey;

    @Value("${cloudinary.api-secret}")
    private String apiSecret;

    private Cloudinary cloudinary;

    @PostConstruct
    public void init() {
        cloudinary = new Cloudinary(ObjectUtils.asMap(
            "cloud_name", cloudName,
            "api_key", apiKey,
            "api_secret", apiSecret,
            "secure", true
        ));
    }

    @PostMapping
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("message", "Photo select karo pehle"));
            }

            // ✅ Photo seedha Cloudinary pe ja rahi hai
            Map uploadResult = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                "folder", "divya-makeover", // Cloudinary me alag folder ban jayega
                "resource_type", "auto"
            ));

            // Cloudinary se permanent link aa gaya
            String imageUrl = (String) uploadResult.get("secure_url");

            return ResponseEntity.ok(Map.of("imgUrl", imageUrl));

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Upload nahi hua: " + e.getMessage()));
        }
    }
}