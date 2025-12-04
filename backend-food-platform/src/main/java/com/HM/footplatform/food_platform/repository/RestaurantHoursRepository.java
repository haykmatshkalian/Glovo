package com.HM.footplatform.food_platform.repository;

import com.HM.footplatform.food_platform.entity.RestaurantHours;
import com.HM.footplatform.food_platform.entity.RestaurantHours.RestaurantHoursId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestaurantHoursRepository extends JpaRepository<RestaurantHours, RestaurantHoursId> {}
