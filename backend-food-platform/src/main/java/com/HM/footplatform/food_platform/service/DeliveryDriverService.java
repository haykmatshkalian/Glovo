package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.DeliveryDriver;
import com.HM.footplatform.food_platform.repository.DeliveryDriverRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeliveryDriverService {

    private final DeliveryDriverRepository deliveryDriverRepository;

    public DeliveryDriverService(DeliveryDriverRepository deliveryDriverRepository) {
        this.deliveryDriverRepository = deliveryDriverRepository;
    }

    public DeliveryDriver createDriver(DeliveryDriver driver) {
        return deliveryDriverRepository.save(driver);
    }

    public Optional<DeliveryDriver> getDriverById(Long id) {
        return deliveryDriverRepository.findById(id);
    }

    public List<DeliveryDriver> getAllDrivers() {
        return deliveryDriverRepository.findAll();
    }

    public DeliveryDriver updateDriver(DeliveryDriver updatedDriver) {
        Long id = updatedDriver.getDriverId();
        return deliveryDriverRepository.findById(id)
                .map(existing -> {
                    existing.setFirstName(updatedDriver.getFirstName());
                    existing.setLastName(updatedDriver.getLastName());
                    existing.setPhone(updatedDriver.getPhone());
                    existing.setEmail(updatedDriver.getEmail());
                    existing.setVehicleType(updatedDriver.getVehicleType());
                    existing.setVehicleNumber(updatedDriver.getVehicleNumber());
                    existing.setActive(updatedDriver.getActive());
                    return deliveryDriverRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Driver not found"));
    }

    public void deleteDriverById(Long id) {
        deliveryDriverRepository.deleteById(id);
    }

    public List<DeliveryDriver> getAllActiveDriver(Boolean isActiveDriver){
        return deliveryDriverRepository.findAllActive(isActiveDriver);
    }
}
