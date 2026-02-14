package com.tripwise.controller;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tripwise.dto.ApiResponse;
import com.tripwise.dto.ChecklistGroup;
import com.tripwise.dto.OrderResponse;
import com.tripwise.model.OrderItem;
import com.tripwise.model.TripHistory;
import com.tripwise.model.Wallet;
import com.tripwise.model.WalletFlow;
import com.tripwise.repo.OrderRepository;
import com.tripwise.repo.TripHistoryRepository;
import com.tripwise.repo.WalletFlowRepository;
import com.tripwise.repo.WalletRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/me")
@CrossOrigin
public class MeController {
  private final OrderRepository orderRepository;
  private final WalletRepository walletRepository;
  private final WalletFlowRepository walletFlowRepository;
  private final TripHistoryRepository tripHistoryRepository;
  private final ObjectMapper mapper = new ObjectMapper();

  public MeController(OrderRepository orderRepository,
                      WalletRepository walletRepository,
                      WalletFlowRepository walletFlowRepository,
                      TripHistoryRepository tripHistoryRepository) {
    this.orderRepository = orderRepository;
    this.walletRepository = walletRepository;
    this.walletFlowRepository = walletFlowRepository;
    this.tripHistoryRepository = tripHistoryRepository;
  }

  @GetMapping("/orders")
  public ApiResponse<List<OrderResponse>> orders(@RequestParam(defaultValue = "all") String status) throws Exception {
    List<OrderItem> list = "all".equals(status) ? orderRepository.findAll() : orderRepository.findByStatus(status);
    List<OrderResponse> result = new ArrayList<>();
    for (OrderItem order : list) {
      List<String> meta = mapper.readValue(order.getMetaJson(), new TypeReference<>() {});
      List<String> actions = mapper.readValue(order.getActionsJson(), new TypeReference<>() {});
      result.add(new OrderResponse(order.getId(), order.getType(), order.getStatus(), order.getTitle(), meta, actions));
    }
    return new ApiResponse<>(result);
  }

  @GetMapping("/wallet")
  public ApiResponse<Map<String, Object>> wallet() {
    Wallet wallet = walletRepository.findById(1L).orElse(null);
    List<WalletFlow> flows = walletFlowRepository.findAll();
    return new ApiResponse<>(Map.of(
      "rideAmount", wallet == null ? 0 : wallet.getRideAmount(),
      "foodCount", wallet == null ? 0 : wallet.getFoodCount(),
      "flows", flows
    ));
  }

  @GetMapping("/history")
  public ApiResponse<List<TripHistory>> history() {
    return new ApiResponse<>(tripHistoryRepository.findAll());
  }

  @GetMapping("/checklist")
  public ApiResponse<List<ChecklistGroup>> checklist(@RequestParam String city,
                                                     @RequestParam int days) {
    List<String> docs = List.of("身份证", "学生证");
    List<String> clothes = new ArrayList<>(List.of("平底鞋"));
    String weather = getWeather(city);
    if (weather.contains("雨")) {
      clothes.add("雨伞");
    }
    if (weather.contains("15") || weather.contains("12")) {
      clothes.add("卫衣");
    }
    List<String> digital = List.of("充电宝", "充电线", "相机");
    return new ApiResponse<>(List.of(
      new ChecklistGroup("必带证件", docs),
      new ChecklistGroup("衣物建议", clothes),
      new ChecklistGroup("数码补给", digital)
    ));
  }

  private String getWeather(String city) {
    Map<String, String> map = Map.of(
      "成都", "雨天 · 15°C",
      "北京", "晴天 · 20°C",
      "上海", "多云 · 18°C",
      "西安", "晴朗 · 12°C"
    );
    return map.getOrDefault(city, "多云 · 18°C");
  }
}
