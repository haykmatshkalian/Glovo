package com.HM.footplatform.food_platform.controller;

import com.HM.footplatform.food_platform.entity.RestaurantRating;
import com.HM.footplatform.food_platform.service.RestaurantRatingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/restaurant-ratings")
public class RestaurantRatingController {

    private final RestaurantRatingService restaurantRatingService;

    public RestaurantRatingController(RestaurantRatingService restaurantRatingService) {
        this.restaurantRatingService = restaurantRatingService;
    }

    @PostMapping
    public RestaurantRating createRating(@RequestBody RestaurantRating rating) {
        return restaurantRatingService.createRating(rating);
    }

    @GetMapping("/{id}")
    public Optional<RestaurantRating> getRatingById(@PathVariable Long id) {
        return restaurantRatingService.getRatingById(id);
    }

    @GetMapping
    public List<RestaurantRating> getAllRatings() {
        return restaurantRatingService.getAllRatings();
    }

    @PutMapping("/{id}")
    public ResponseEntity<RestaurantRating> updateRating(@PathVariable Long id, @RequestBody RestaurantRating rating) {
        rating.setRatingId(id);
        return ResponseEntity.ok(restaurantRatingService.updateRating(rating));
    }

    @DeleteMapping("/{id}")
    public void deleteRating(@PathVariable Long id) {
        restaurantRatingService.deleteRatingById(id);
    }
}
