package com.tripwise.repo;

import com.tripwise.model.TripHistory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TripHistoryRepository extends JpaRepository<TripHistory, Long> {}
