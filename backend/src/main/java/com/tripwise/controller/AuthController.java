package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {
  @PostMapping("/login")
  public ApiResponse<Map<String, Object>> login() {
    return new ApiResponse<>(Map.of(
      "token", "mock-token",
      "user", Map.of("name", "微信用户", "phone", "138****0000")
    ));
  }

  @PostMapping("/logout")
  public ApiResponse<Boolean> logout() {
    return new ApiResponse<>(true);
  }
}
