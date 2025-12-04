package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Category;
import com.HM.footplatform.food_platform.entity.MenuItem;
import com.HM.footplatform.food_platform.repository.MenuItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;

    public MenuItemService(MenuItemRepository menuItemRepository) {
        this.menuItemRepository = menuItemRepository;
    }

    public MenuItem createMenuItem(MenuItem menuItem) {
        return menuItemRepository.save(menuItem);
    }

    public Optional<MenuItem> getMenuItemById(Long id) {
        return menuItemRepository.findById(id);
    }

    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    public MenuItem updateMenuItem(MenuItem updatedMenuItem) {
        Long id = updatedMenuItem.getItemId();
        return menuItemRepository.findById(id)
                .map(existing -> {
                    existing.setItemName(updatedMenuItem.getItemName());
                    existing.setDescription(updatedMenuItem.getDescription());
                    existing.setPrice(updatedMenuItem.getPrice());
                    existing.setCategory(updatedMenuItem.getCategory());
                    existing.setVegetarian(updatedMenuItem.isVegetarian());
                    existing.setAvailable(updatedMenuItem.isAvailable());
                    existing.setAverageRating(updatedMenuItem.getAverageRating());
                    existing.setRatingCount(updatedMenuItem.getRatingCount());
                    existing.setRestaurant(updatedMenuItem.getRestaurant());
                    return menuItemRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("MenuItem not found"));
    }

    public void deleteMenuItemById(Long id) {
        menuItemRepository.deleteById(id);
    }

    public List<MenuItem> searchMenuItems(String mealName) {
        return menuItemRepository.findAll().stream()
                .filter(item -> item.getItemName().toLowerCase().contains(mealName.toLowerCase()))
                .toList();
    }

//    public List<MenuItem> getFilteredCategoryItems(Category category) {
////        List<MenuItem> items = menuItemRepository.findAll();
////        if(category!=null) {
////            items.stream().filter(i -> i.getCategory() == category).toList();
////        }
//        return menuItemRepository.findItemsByCategory(category);
//    }
//
//    public List<MenuItem> getFilteredVegeterianItems(Boolean vegetarian) {
////        List<MenuItem> items = menuItemRepository.findAll();
////        if(vegetarian!=null) {
////            items.stream().filter(i -> i.getAvailable() == vegetarian).toList();
////        }
//
//        return menuItemRepository.findItemsByCategory(vegetarian);
//    }
//
//    public List<MenuItem> getFilteredMenuItems(Double minRating, Double maxRating) {
//        List<MenuItem> items = menuItemRepository.findAll();
//
//        if (minRating != null) {
//            items = menuItemRepository.findByRatingBelow(minRating);
//        }
//
//        if (maxRating != null) {
//            items = menuItemRepository.findByRatingAbove(maxRating);
//        }
//
//        return items;
//    }
//
//    public List<MenuItem> getFilteredMenuItemsByPrice(Double minPrice, Double maxPrice) {
//        List<MenuItem> items = menuItemRepository.findAll();
//
//        if (minPrice != null) {
//            items = menuItemRepository.findByPriceBelow(minPrice);
//        }
//
//        if (maxPrice != null) {
//            items = menuItemRepository.findByPriceAbove(maxPrice);
//        }
//
//        return items;
//    }


    public List<MenuItem> findFilteredItems (Category category, Boolean isVegetarian, Double minRating, Double maxRating, Double minPrice, Double maxPrice){

        return menuItemRepository.findFilteredItems(category, isVegetarian, minRating, maxRating, minPrice, maxPrice);


    }

}
