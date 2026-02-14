package com.tripwise.dto;

import java.util.List;

public class PlanDay {
  private final String day;
  private final List<String> items;

  public PlanDay(String day, List<String> items) {
    this.day = day;
    this.items = items;
  }

  public String getDay() { return day; }
  public List<String> getItems() { return items; }
}
