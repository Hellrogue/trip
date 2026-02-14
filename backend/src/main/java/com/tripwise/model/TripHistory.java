package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "trip_history")
public class TripHistory {
  @Id
  private Long id;
  private String title;
  private String meta;
  private String stats;

  public Long getId() { return id; }
  public String getTitle() { return title; }
  public String getMeta() { return meta; }
  public String getStats() { return stats; }
}
