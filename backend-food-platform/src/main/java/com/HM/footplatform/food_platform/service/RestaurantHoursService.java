package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.RestaurantHours;
import com.HM.footplatform.food_platform.entity.RestaurantHours.RestaurantHoursId;
import com.HM.footplatform.food_platform.repository.RestaurantHoursRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RestaurantHoursService {

    private final RestaurantHoursRepository repository;

    public RestaurantHoursService(RestaurantHoursRepository repository) {
        this.repository = repository;
    }

    public RestaurantHours save(RestaurantHours hours) {
        return repository.save(hours);
    }

    public Optional<RestaurantHours> get(RestaurantHoursId id) {
        return repository.findById(id);
    }

    public List<RestaurantHours> getAll() {
        return repository.findAll();
    }

    public RestaurantHours update(RestaurantHours hours) {
        return repository.save(hours);
    }

    public void delete(RestaurantHoursId id) {
        repository.deleteById(id);
    }
}
