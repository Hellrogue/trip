package com.tripwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "pois")
public class Poi {
  @Id
  private Long id;
  private String name;
  private String city;

  @Column(name = "cover_image")
  private String coverImage;
  private String tags;
  private Double lng;
  private Double lat;
  private Boolean featured;

  public Long getId() { return id; }
  public String getName() { return name; }
  public String getCity() { return city; }
  public String getCoverImage() { return coverImage; }
  public String getTags() { return tags; }
  public Double getLng() { return lng; }
  public Double getLat() { return lat; }
  public Boolean getFeatured() { return featured; }
}
