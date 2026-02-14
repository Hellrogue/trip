package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import com.tripwise.model.Poi;
import com.tripwise.repo.PoiRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin
public class PlanController {
  private final PoiRepository poiRepository;

  public PlanController(PoiRepository poiRepository) {
    this.poiRepository = poiRepository;
  }

  @GetMapping("/featured")
  public ApiResponse<List<Poi>> featured() {
    return new ApiResponse<>(poiRepository.findByFeaturedTrue());
  }
}
