package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Order;
import com.HM.footplatform.food_platform.entity.OrderItem;
import com.HM.footplatform.food_platform.repository.OrderRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Transactional
    public Order createOrder(Order order) {
        // Set bidirectional relationship
        if (order.getOrderItems() != null) {
            for (OrderItem item : order.getOrderItems()) {
                item.setOrder(order);
            }
        }

        return orderRepository.save(order);
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order updateOrder(Order updatedOrder) {
        Long id = updatedOrder.getOrderId();
        return orderRepository.findById(id)
                .map(existing -> {
                    existing.setCustomer(updatedOrder.getCustomer());
                    existing.setRestaurant(updatedOrder.getRestaurant());
                    existing.setOrderDate(updatedOrder.getOrderDate());
                    existing.setTotalAmount(updatedOrder.getTotalAmount());
                    existing.setStatus(updatedOrder.getStatus());
                    return orderRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    public void deleteOrderById(Long id) {
        orderRepository.deleteById(id);
    }
}