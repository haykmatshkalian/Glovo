package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Delivery;
import com.HM.footplatform.food_platform.repository.DeliveryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeliveryService {

    private final DeliveryRepository deliveryRepository;

    public DeliveryService(DeliveryRepository deliveryRepository) {
        this.deliveryRepository = deliveryRepository;
    }

    public Delivery createDelivery(Delivery delivery) {
        return deliveryRepository.save(delivery);
    }

    public Optional<Delivery> getDeliveryById(Long id) {
        return deliveryRepository.findById(id);
    }

    public List<Delivery> getAllDeliveries() {
        return deliveryRepository.findAll();
    }

    public Delivery updateDelivery(Delivery updatedDelivery) {
        Long id = updatedDelivery.getDeliveryId();
        return deliveryRepository.findById(id)
                .map(existing -> {
                    existing.setOrder(updatedDelivery.getOrder());
                    existing.setDriver(updatedDelivery.getDriver());
                    existing.setPickupTime(updatedDelivery.getPickupTime());
                    existing.setDeliveryTime(updatedDelivery.getDeliveryTime());
                    return deliveryRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Delivery not found"));
    }

    public void deleteDeliveryById(Long id) {
        deliveryRepository.deleteById(id);
    }
}
