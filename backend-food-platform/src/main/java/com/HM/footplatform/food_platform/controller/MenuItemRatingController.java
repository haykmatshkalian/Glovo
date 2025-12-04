package com.HM.footplatform.food_platform.controller;

import com.HM.footplatform.food_platform.entity.MenuItemRating;
import com.HM.footplatform.food_platform.service.MenuItemRatingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/menu-item-ratings")
public class MenuItemRatingController {

    private final MenuItemRatingService menuItemRatingService;

    public MenuItemRatingController(MenuItemRatingService menuItemRatingService) {
        this.menuItemRatingService = menuItemRatingService;
    }

    @PostMapping
    public MenuItemRating createRating(@RequestBody MenuItemRating rating) {
        return menuItemRatingService.createMenuItemRating(rating);
    }

    @GetMapping("/{id}")
    public Optional<MenuItemRating> getRatingById(@PathVariable Long id) {
        return menuItemRatingService.getMenuItemRatingById(id);
    }

    @GetMapping
    public List<MenuItemRating> getAllRatings() {
        return menuItemRatingService.getAllMenuItemRatings();
    }

    @PutMapping("/{id}")
    public ResponseEntity<MenuItemRating> updateRating(@PathVariable Long id, @RequestBody MenuItemRating rating) {
        rating.setRatingId(id);
        return ResponseEntity.ok(menuItemRatingService.updateMenuItemRating(rating));
    }

    @DeleteMapping("/{id}")
    public void deleteRating(@PathVariable Long id) {
        menuItemRatingService.deleteMenuItemRatingById(id);
    }
}
