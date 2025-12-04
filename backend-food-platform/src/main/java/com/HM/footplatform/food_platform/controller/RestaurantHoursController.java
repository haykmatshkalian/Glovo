package com.HM.footplatform.food_platform.controller;

import com.HM.footplatform.food_platform.entity.Restaurant;
import com.HM.footplatform.food_platform.entity.RestaurantHours;
import com.HM.footplatform.food_platform.entity.RestaurantHours.RestaurantHoursId;
import com.HM.footplatform.food_platform.service.RestaurantHoursService;
import com.HM.footplatform.food_platform.service.RestaurantService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/restaurant-hours")
public class RestaurantHoursController {

    private final RestaurantHoursService hoursService;
    private final RestaurantService restaurantService;

    public RestaurantHoursController(RestaurantHoursService hoursService, RestaurantService restaurantService) {
        this.hoursService = hoursService;
        this.restaurantService = restaurantService;
    }

    @PostMapping
    public RestaurantHours create(@RequestBody RestaurantHours hours) {
        return hoursService.save(hours);
    }

    @GetMapping
    public List<RestaurantHours> getAll() {
        return hoursService.getAll();
    }

    @GetMapping("/{restaurantId}/{dayOfWeek}")
    public ResponseEntity<RestaurantHours> get(
            @PathVariable Long restaurantId,
            @PathVariable String dayOfWeek
    ) {
        Optional<Restaurant> restaurantOpt = restaurantService.getRestaurantById(restaurantId);
        if (restaurantOpt.isEmpty()) return ResponseEntity.notFound().build();

        RestaurantHoursId id = new RestaurantHoursId(restaurantOpt.get(), dayOfWeek);
        Optional<RestaurantHours> result = hoursService.get(id);
        return result.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{restaurantId}/{dayOfWeek}")
    public ResponseEntity<RestaurantHours> update(
            @PathVariable Long restaurantId,
            @PathVariable String dayOfWeek,
            @RequestBody RestaurantHours hours
    ) {
        Optional<Restaurant> restaurantOpt = restaurantService.getRestaurantById(restaurantId);
        if (restaurantOpt.isEmpty()) return ResponseEntity.notFound().build();

        hours.setId(new RestaurantHoursId(restaurantOpt.get(), dayOfWeek));
        return ResponseEntity.ok(hoursService.update(hours));
    }

    @DeleteMapping("/{restaurantId}/{dayOfWeek}")
    public void delete(@PathVariable Long restaurantId, @PathVariable String dayOfWeek) {
        Optional<Restaurant> restaurantOpt = restaurantService.getRestaurantById(restaurantId);
        if (restaurantOpt.isEmpty()) return;

        RestaurantHoursId id = new RestaurantHoursId(restaurantOpt.get(), dayOfWeek);
        hoursService.delete(id);
    }
}
