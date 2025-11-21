package com.example.backend.controller;

import com.example.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final UserService userService;
    public AdminController(UserService userService) {
        this.userService = userService;
    }

    // Only accessible to ROLE_ADMIN (protected by SecurityConfig)
    @PostMapping("/assign-admin")
    public ResponseEntity<?> assignAdmin(@RequestParam String email) {
        var u = userService.assignAdmin(email);
        return ResponseEntity.ok(u);
    }
}
