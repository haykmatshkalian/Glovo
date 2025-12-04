package com.HM.footplatform.food_platform.repository;

import com.HM.footplatform.food_platform.entity.Category;
import com.HM.footplatform.food_platform.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    @Query("""
    SELECT m FROM MenuItem m
    WHERE (:category IS NULL OR m.category.categoryName = :category)
      AND (:isVegetarian IS NULL OR m.isVegetarian = :isVegetarian)
      AND (:minRating IS NULL OR m.averageRating >= :minRating)
      AND (:maxRating IS NULL OR m.averageRating <= :maxRating)
      AND (:minPrice IS NULL OR m.price >= :minPrice)
      AND (:maxPrice IS NULL OR m.price <= :maxPrice)
""")
    List<MenuItem> findFilteredItems(
            @Param("category") Category category,
            @Param("isVegetarian") Boolean isVegetarian,
            @Param("minRating") Double minRating,
            @Param("maxRating") Double maxRating,
            @Param("minPrice") Double minPrice,
            @Param("maxPrice") Double maxPrice
    );
}




