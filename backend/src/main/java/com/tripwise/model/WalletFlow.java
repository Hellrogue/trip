package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "wallet_flows")
public class WalletFlow {
  @Id
  private Long id;
  private String message;

  public Long getId() { return id; }
  public String getMessage() { return message; }
}
