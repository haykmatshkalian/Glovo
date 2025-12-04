import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Restaurant } from '../../../core/models/restaurant.model';

@Component({
  selector: 'app-restaurant-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-card.html',
  styleUrl: './restaurant-card.scss'
})
export class RestaurantCardComponent {
  restaurant = input.required<Restaurant>();

  restaurantClicked = output<Restaurant>();

  constructor(private router: Router) {}

  openRestaurant(): void {
    const rest = this.restaurant();
    this.router.navigate(['/restaurant', rest.restaurantId]);
    this.restaurantClicked.emit(rest);
  }

  getStars(): { full: number[], empty: number[] } {
    const rating = this.restaurant().rating || 0;
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;

    return {
      full: Array(fullStars).fill(0),
      empty: Array(emptyStars).fill(0)
    };
  }

  getCuisineIcon(cuisineType: string): string {
    const iconMap: { [key: string]: string } = {
      'Italian': '🍝',
      'Chinese': '🥡',
      'American': '🍔',
      'Mexican': '🌮',
      'Japanese': '🍱',
      'Indian': '🍛',
      'Vegetarian': '🥗',
      'Mediterranean': '🫒',
      'Thai': '🍜',
      'Korean': '🍲',
      'French': '🥐',
      'Greek': '🥙'
    };

    return iconMap[cuisineType] || '🍽️';
  }

  getDeliveryFeeText(): string {
    const fee = this.restaurant().deliveryFee;
    if (fee === 0) return 'Free delivery';
    return `$${fee?.toFixed(2)} delivery`;
  }
}
