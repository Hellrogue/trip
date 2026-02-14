package com.tripwise.dto;

import java.util.List;

public class ChecklistGroup {
  private final String group;
  private final List<String> items;

  public ChecklistGroup(String group, List<String> items) {
    this.group = group;
    this.items = items;
  }

  public String getGroup() {
    return group;
  }

  public List<String> getItems() {
    return items;
  }
}
