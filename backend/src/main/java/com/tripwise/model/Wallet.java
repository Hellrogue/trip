package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "wallet")
public class Wallet {
  @Id
  private Long id;

  @Column(name = "ride_amount")
  private Integer rideAmount;

  @Column(name = "food_count")
  private Integer foodCount;

  public Long getId() { return id; }
  public Integer getRideAmount() { return rideAmount; }
  public Integer getFoodCount() { return foodCount; }
}
