package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Restaurant;
import com.HM.footplatform.food_platform.repository.RestaurantRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RestaurantService {

    private final RestaurantRepository restaurantRepository;

    public RestaurantService(RestaurantRepository restaurantRepository) {
        this.restaurantRepository = restaurantRepository;
    }

    public Restaurant createRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    public Optional<Restaurant> getRestaurantById(Long id) {
        return restaurantRepository.findById(id);
    }

    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    public Restaurant updateRestaurant(Restaurant updatedRestaurant) {
        Long id = updatedRestaurant.getRestaurantId();
        return restaurantRepository.findById(id)
                .map(existing -> {
                    existing.setRestaurantName(updatedRestaurant.getRestaurantName());
                    existing.setCuisineType(updatedRestaurant.getCuisineType());
                    existing.setRestaurantAddress(updatedRestaurant.getRestaurantAddress());
                    existing.setRating(updatedRestaurant.getRating());
                    existing.setDeliveryFee(updatedRestaurant.getDeliveryFee());
                    return restaurantRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }

    public void deleteRestaurantById(Long id) {
        restaurantRepository.deleteById(id);
    }

//    public List<Restaurant> findByRatingBetween(Double minRating, Double maxRating){
//        List<Restaurant> restaurants = restaurantRepository.findAll();
//
//        if(minRating!=null){
////            restaurants = restaurants.stream().filter(r -> r.getRating()>=minRating).toList();
//            restaurants = restaurantRepository.findByRatingBelow(minRating);
//        }
//
//        if(maxRating!=null){
////            restaurants = restaurants.stream().filter(r -> r.getRating()<=maxRating).toList();
//            restaurants = restaurantRepository.findByRatingAbove(maxRating);
//
//        }
//
//        return restaurants;
//
//
////        return restaurantRepository.findByRatingBetween(minRating, maxRating);
//    }
//
//    public List<Restaurant> findByRestaurantName(String restaurantName){
////        List<Restaurant> restaurants = restaurantRepository.findAll();
////
////        if(restaurantName!=null){
////            restaurants = restaurants.stream().filter(r -> r.getRestaurantName().equalsIgnoreCase(restaurantName)).toList();
////        }
//
//        return restaurantRepository.findByRestaurantName(restaurantName);
//    }
//


    public List<Restaurant> findByFiltered(String restaurantName, Double maxRating, Double minRating){
        return restaurantRepository.findByFiltered(restaurantName, maxRating, minRating);
    }



}
