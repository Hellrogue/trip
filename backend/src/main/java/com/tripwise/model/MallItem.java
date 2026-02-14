package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "mall_items")
public class MallItem {
  @Id
  private Long id;
  private String type;
  private String title;

  @Column(name = "description")
  private String description;
  private String price;

  @Column(name = "save_amount")
  private String saveAmount;

  public Long getId() { return id; }
  public String getType() { return type; }
  public String getTitle() { return title; }
  public String getDescription() { return description; }
  public String getPrice() { return price; }
  public String getSaveAmount() { return saveAmount; }
}
