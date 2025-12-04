package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.MenuItemRating;
import com.HM.footplatform.food_platform.repository.MenuItemRatingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuItemRatingService {

    private final MenuItemRatingRepository menuItemRatingRepository;

    public MenuItemRatingService(MenuItemRatingRepository menuItemRatingRepository) {
        this.menuItemRatingRepository = menuItemRatingRepository;
    }

    public MenuItemRating createMenuItemRating(MenuItemRating rating) {
        return menuItemRatingRepository.save(rating);
    }

    public Optional<MenuItemRating> getMenuItemRatingById(Long id) {
        return menuItemRatingRepository.findById(id);
    }

    public List<MenuItemRating> getAllMenuItemRatings() {
        return menuItemRatingRepository.findAll();
    }

    public MenuItemRating updateMenuItemRating(MenuItemRating updatedRating) {
        Long id = updatedRating.getRatingId();
        return menuItemRatingRepository.findById(id)
                .map(existing -> {
                    existing.setRatingValue(updatedRating.getRatingValue());
                    existing.setReviewComment(updatedRating.getReviewComment());
                    existing.setCustomer(updatedRating.getCustomer());
                    existing.setMenuItem(updatedRating.getMenuItem());
                    existing.setOrder(updatedRating.getOrder());
                    return menuItemRatingRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("MenuItemRating not found"));
    }

    public void deleteMenuItemRatingById(Long id) {
        menuItemRatingRepository.deleteById(id);
    }
}
