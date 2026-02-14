package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "orders")
public class OrderItem {
  @Id
  private Long id;
  private String type;
  private String status;
  private String title;

  @Column(name = "meta_json")
  private String metaJson;

  @Column(name = "actions_json")
  private String actionsJson;

  public Long getId() { return id; }
  public String getType() { return type; }
  public String getStatus() { return status; }
  public String getTitle() { return title; }
  public String getMetaJson() { return metaJson; }
  public String getActionsJson() { return actionsJson; }
}
