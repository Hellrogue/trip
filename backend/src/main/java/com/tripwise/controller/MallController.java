package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import com.tripwise.model.MallItem;
import com.tripwise.repo.MallItemRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mall")
@CrossOrigin
public class MallController {
  private final MallItemRepository mallItemRepository;

  public MallController(MallItemRepository mallItemRepository) {
    this.mallItemRepository = mallItemRepository;
  }

  @GetMapping
  public ApiResponse<List<MallItem>> list(@RequestParam(defaultValue = "city") String type) {
    return new ApiResponse<>(mallItemRepository.findByType(type));
  }
}
