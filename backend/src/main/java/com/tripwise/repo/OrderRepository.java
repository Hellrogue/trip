package com.tripwise.repo;

import com.tripwise.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<OrderItem, Long> {
  List<OrderItem> findByStatus(String status);
}
