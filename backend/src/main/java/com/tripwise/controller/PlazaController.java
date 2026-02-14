package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import com.tripwise.model.PlazaNote;
import com.tripwise.repo.PlazaNoteRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/plaza")
@CrossOrigin
public class PlazaController {
  private final PlazaNoteRepository plazaNoteRepository;

  public PlazaController(PlazaNoteRepository plazaNoteRepository) {
    this.plazaNoteRepository = plazaNoteRepository;
  }

  @GetMapping("/notes")
  public ApiResponse<List<PlazaNote>> notes() {
    return new ApiResponse<>(plazaNoteRepository.findAll());
  }
}
