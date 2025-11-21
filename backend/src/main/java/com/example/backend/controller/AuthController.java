package com.example.backend.controller;

import com.example.backend.dto.AuthRequest;
import com.example.backend.dto.AuthResponse;
import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;
import com.example.backend.security.JwtUtil;
import com.example.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

  private final UserService userService;
  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtUtil jwtUtil;

  public AuthController(UserService userService, UserRepository userRepository,
                        PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
    this.userService = userService;
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtUtil = jwtUtil;
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@Valid @RequestBody AuthRequest req) {
    User user = userService.register(req.getName(), req.getEmail(), req.getPassword());
    String token = jwtUtil.generateToken(user.getEmail());
    return ResponseEntity.ok(new AuthResponse(token, user.getEmail()));
  }

  @PostMapping("/login")
  public ResponseEntity<?> login(@Valid @RequestBody AuthRequest req) {
    var userOpt = userRepository.findByEmail(req.getEmail());
    if (userOpt.isEmpty()) return ResponseEntity.status(401).body("Invalid credentials");

    var user = userOpt.get();
    if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
      return ResponseEntity.status(401).body("Invalid credentials");
    }
    String token = jwtUtil.generateToken(user.getEmail());
    return ResponseEntity.ok(new AuthResponse(token, user.getEmail()));
  }
}
