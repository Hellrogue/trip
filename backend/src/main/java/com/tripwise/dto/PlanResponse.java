package com.tripwise.dto;

import java.util.List;

public class PlanResponse {
  private final List<PlanDay> schedule;
  private final int rideCount;

  public PlanResponse(List<PlanDay> schedule, int rideCount) {
    this.schedule = schedule;
    this.rideCount = rideCount;
  }

  public List<PlanDay> getSchedule() { return schedule; }
  public int getRideCount() { return rideCount; }
}
