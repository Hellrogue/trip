package com.tripwise.repo;

import com.tripwise.model.MallItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MallItemRepository extends JpaRepository<MallItem, Long> {
  List<MallItem> findByType(String type);
}
