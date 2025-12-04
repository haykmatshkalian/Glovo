package com.HM.footplatform.food_platform.controller;

import com.HM.footplatform.food_platform.entity.DeliveryDriver;
import com.HM.footplatform.food_platform.service.DeliveryDriverService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/drivers")
public class DeliveryDriverController {

    private final DeliveryDriverService deliveryDriverService;

    public DeliveryDriverController(DeliveryDriverService deliveryDriverService) {
        this.deliveryDriverService = deliveryDriverService;
    }

    @PostMapping
    public DeliveryDriver createDriver(@RequestBody DeliveryDriver driver) {
        return deliveryDriverService.createDriver(driver);
    }

    @GetMapping("/{id}")
    public Optional<DeliveryDriver> getDriverById(@PathVariable Long id) {
        return deliveryDriverService.getDriverById(id);
    }

    @GetMapping
    public List<DeliveryDriver> getAllDrivers(
            @RequestParam(required = false) Boolean isActive
    ) {

        List<DeliveryDriver> drivers = deliveryDriverService.getAllDrivers();

        if(isActive != null) {
            drivers = deliveryDriverService.getAllActiveDriver(isActive);
        }

        return drivers;
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeliveryDriver> updateDriver(@PathVariable Long id, @RequestBody DeliveryDriver driver) {
        driver.setDriverId(id);
        return ResponseEntity.ok(deliveryDriverService.updateDriver(driver));
    }

    @DeleteMapping("/{id}")
    public void deleteDriver(@PathVariable Long id) {
        deliveryDriverService.deleteDriverById(id);
    }
}
