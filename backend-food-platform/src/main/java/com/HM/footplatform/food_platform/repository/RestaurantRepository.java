package com.HM.footplatform.food_platform.repository;

import com.HM.footplatform.food_platform.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    @Query("""
    select r from Restaurant r
    where (:restaurantName is null or lower(r.restaurantName) like lower(cast(:restaurantName as text)))
    and (:maxRating is null or r.rating <= :maxRating)
    and (:minRating is null or r.rating >= :minRating)
""")
    List<Restaurant> findByFiltered(
            @Param("restaurantName") String restaurantName,
            @Param("maxRating") Double maxRating,
            @Param("minRating") Double minRating
    );

}