package com.HM.footplatform.food_platform.repository;

import com.HM.footplatform.food_platform.entity.DeliveryDriver;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeliveryDriverRepository extends JpaRepository<DeliveryDriver, Long> {

    @Query("select dd from DeliveryDriver dd where dd.isActive = :isActive ")
    List<DeliveryDriver> findAllActive(@Param("isActive") Boolean isActive);
}