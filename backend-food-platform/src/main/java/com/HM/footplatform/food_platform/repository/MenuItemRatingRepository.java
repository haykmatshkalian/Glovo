package com.HM.footplatform.food_platform.repository;

import com.HM.footplatform.food_platform.entity.MenuItemRating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MenuItemRatingRepository extends JpaRepository<MenuItemRating, Long> {

}
