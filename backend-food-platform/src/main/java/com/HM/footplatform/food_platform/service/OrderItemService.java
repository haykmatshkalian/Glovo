package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.OrderItem;
import com.HM.footplatform.food_platform.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {

    private final OrderItemRepository orderItemRepository;

    public OrderItemService(OrderItemRepository orderItemRepository) {
        this.orderItemRepository = orderItemRepository;
    }

    public OrderItem createOrderItem(OrderItem orderItem) {
        return orderItemRepository.save(orderItem);
    }

    public Optional<OrderItem> getOrderItemById(Long id) {
        return orderItemRepository.findById(id);
    }

    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }

    public OrderItem updateOrderItem(OrderItem updatedOrderItem) {
        Long id = updatedOrderItem.getOrderItemId();
        return orderItemRepository.findById(id)
                .map(existing -> {
                    existing.setOrder(updatedOrderItem.getOrder());
                    existing.setMenuItem(updatedOrderItem.getMenuItem());
                    existing.setQuantity(updatedOrderItem.getQuantity());
                    existing.setPrice(updatedOrderItem.getPrice());
                    return orderItemRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("OrderItem not found"));
    }

    public void deleteOrderItemById(Long id) {
        orderItemRepository.deleteById(id);
    }
}
