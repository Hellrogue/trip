package com.tripwise.dto;

import java.util.List;

public class OrderResponse {
  private final Long id;
  private final String type;
  private final String status;
  private final String title;
  private final List<String> meta;
  private final List<String> actions;

  public OrderResponse(Long id, String type, String status, String title, List<String> meta, List<String> actions) {
    this.id = id;
    this.type = type;
    this.status = status;
    this.title = title;
    this.meta = meta;
    this.actions = actions;
  }

  public Long getId() { return id; }
  public String getType() { return type; }
  public String getStatus() { return status; }
  public String getTitle() { return title; }
  public List<String> getMeta() { return meta; }
  public List<String> getActions() { return actions; }
}
