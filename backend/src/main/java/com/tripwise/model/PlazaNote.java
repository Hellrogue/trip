package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "plaza_notes")
public class PlazaNote {
  @Id
  private Long id;
  private String title;
  private String author;
  private String place;
  private String cover;

  @Column(name = "poi_id")
  private Long poiId;

  public Long getId() { return id; }
  public String getTitle() { return title; }
  public String getAuthor() { return author; }
  public String getPlace() { return place; }
  public String getCover() { return cover; }
  public Long getPoiId() { return poiId; }
}
