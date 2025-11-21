package com.example.backend.service;

import com.example.backend.entity.Role;
import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class UserService {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
  }

  public User register(String name, String email, String password) {
    if (userRepository.existsByEmail(email)) {
      throw new RuntimeException("Email already exists");
    }
    User user = User.builder()
            .name(name)
            .email(email)
            .password(passwordEncoder.encode(password))
            .roles(Set.of(Role.ROLE_USER))
            .build();
    return userRepository.save(user);
  }

  public User assignAdmin(String email) {
    var user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    var roles = user.getRoles();
    roles.add(Role.ROLE_ADMIN);
    user.setRoles(roles);
    return userRepository.save(user);
  }
}
