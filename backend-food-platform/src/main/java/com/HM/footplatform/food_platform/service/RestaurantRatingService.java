package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.RestaurantRating;
import com.HM.footplatform.food_platform.repository.RestaurantRatingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RestaurantRatingService {

    private final RestaurantRatingRepository restaurantRatingRepository;

    public RestaurantRatingService(RestaurantRatingRepository restaurantRatingRepository) {
        this.restaurantRatingRepository = restaurantRatingRepository;
    }

    public RestaurantRating createRating(RestaurantRating rating) {
        return restaurantRatingRepository.save(rating);
    }

    public Optional<RestaurantRating> getRatingById(Long id) {
        return restaurantRatingRepository.findById(id);
    }

    public List<RestaurantRating> getAllRatings() {
        return restaurantRatingRepository.findAll();
    }

    public RestaurantRating updateRating(RestaurantRating updatedRating) {
        Long id = updatedRating.getRatingId();
        return restaurantRatingRepository.findById(id)
                .map(existing -> {
                    existing.setRatingValue(updatedRating.getRatingValue());
                    existing.setReviewComment(updatedRating.getReviewComment());
                    existing.setCustomer(updatedRating.getCustomer());
                    existing.setRestaurant(updatedRating.getRestaurant());
                    existing.setOrder(updatedRating.getOrder());
                    return restaurantRatingRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("RestaurantRating not found"));
    }

    public void deleteRatingById(Long id) {
        restaurantRatingRepository.deleteById(id);
    }
}
