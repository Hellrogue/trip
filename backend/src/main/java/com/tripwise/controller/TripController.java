package com.tripwise.controller;

import com.tripwise.dto.ApiResponse;
import com.tripwise.dto.PlanDay;
import com.tripwise.dto.PlanResponse;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin
public class TripController {
  private final Map<String, List<String>> recommendSource = Map.of(
    "成都", List.of("春熙路", "宽窄巷子", "锦里", "大熊猫基地", "都江堰", "太古里", "人民公园"),
    "北京", List.of("故宫", "天安门", "景山公园", "环球影城", "王府井", "南锣鼓巷"),
    "上海", List.of("外滩", "迪士尼", "豫园", "南京路", "陆家嘴", "新天地"),
    "西安", List.of("兵马俑", "大雁塔", "回民街", "城墙", "大唐不夜城", "钟楼")
  );

  @GetMapping("/plan")
  public ApiResponse<PlanResponse> plan(@RequestParam String city,
                                        @RequestParam int days) {
    List<String> source = recommendSource.getOrDefault(city, recommendSource.get("成都"));
    int itemsPerDay = (int) Math.ceil(source.size() / (double) days);
    List<PlanDay> schedule = new ArrayList<>();
    for (int i = 0; i < days; i += 1) {
      int start = i * itemsPerDay;
      List<String> dayItems = source.subList(Math.min(start, source.size()), Math.min(start + itemsPerDay, source.size()));
      schedule.add(new PlanDay("Day " + (i + 1), dayItems.isEmpty() ? List.of("推荐补齐") : dayItems));
    }
    int rideCount = Math.max(3, days * 2);
    return new ApiResponse<>(new PlanResponse(schedule, rideCount));
  }

  @PostMapping("/save")
  public ApiResponse<Boolean> save() {
    return new ApiResponse<>(true);
  }
}
