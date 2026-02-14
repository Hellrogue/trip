package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import com.tripwise.model.Poi;
import com.tripwise.repo.PoiRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class HomeController {
  private final PoiRepository poiRepository;
  private final Map<String, List<Long>> bagStore = new HashMap<>();

  public HomeController(PoiRepository poiRepository) {
    this.poiRepository = poiRepository;
  }

  @GetMapping("/pois")
  public ApiResponse<List<Poi>> pois(@RequestParam(defaultValue = "") String query) {
    if (query == null || query.isBlank()) {
      return new ApiResponse<>(poiRepository.findAll());
    }
    return new ApiResponse<>(poiRepository.findByNameContaining(query));
  }

  @GetMapping("/bag")
  public ApiResponse<List<Poi>> bag(@RequestParam(defaultValue = "guest") String userId) {
    List<Long> ids = bagStore.get(userId);
    if (ids == null || ids.isEmpty()) {
      return new ApiResponse<>(poiRepository.findByFeaturedTrue());
    }
    return new ApiResponse<>(poiRepository.findAllById(ids));
  }

  @PostMapping("/bag")
  public ApiResponse<Boolean> addToBag(@RequestParam(defaultValue = "guest") String userId,
                                       @RequestParam Long poiId) {
    bagStore.computeIfAbsent(userId, key -> new ArrayList<>()).add(poiId);
    return new ApiResponse<>(true);
  }

  @DeleteMapping("/bag/{poiId}")
  public ApiResponse<Boolean> removeFromBag(@RequestParam(defaultValue = "guest") String userId,
                                            @PathVariable Long poiId) {
    bagStore.computeIfAbsent(userId, key -> new ArrayList<>()).remove(poiId);
    return new ApiResponse<>(true);
  }
}
