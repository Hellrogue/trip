package com.tripwise.repo;

import com.tripwise.model.Poi;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PoiRepository extends JpaRepository<Poi, Long> {
  List<Poi> findByNameContaining(String name);
  List<Poi> findByFeaturedTrue();
}
