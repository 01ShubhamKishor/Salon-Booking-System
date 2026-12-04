package com.Makeover.Controller;

import com.Makeover.Config.JwtUtils;
import com.Makeover.Entity.Admin;
import com.Makeover.Repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder; 
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AdminRepository adminRepo;
    @Autowired private JwtUtils jwtUtils;

    @Autowired
    private PasswordEncoder passwordEncoder; 

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Admin admin) {
        if (adminRepo.findByUserName(admin.getUserName()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already Exist!");
        }
        
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        adminRepo.save(admin);
        return ResponseEntity.ok("Admin created Succesfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Admin admin) {
        var optionalAdmin = adminRepo.findByUserName(admin.getUserName());
        if (optionalAdmin.isEmpty()) {
            return ResponseEntity.status(401).body("User Not Found!");
        }
        Admin dbAdmin = optionalAdmin.get();

    
        if (!passwordEncoder.matches(admin.getPassword(), dbAdmin.getPassword())) {
            return ResponseEntity.status(401).body("Wrong Password!");
        }

        String token = jwtUtils.generateToken(dbAdmin.getUserName());
        Map<String, String> res = new HashMap<>();
        res.put("token", token);
        res.put("username", dbAdmin.getUserName());
        return ResponseEntity.ok(res);
    }
}