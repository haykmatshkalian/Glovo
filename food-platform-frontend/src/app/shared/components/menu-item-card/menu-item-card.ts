import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../../core/models/menu-item.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-menu-item-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-item-card.html',
  styleUrl: './menu-item-card.scss'
})
export class MenuItemCardComponent {
  menuItem = input.required<MenuItem>();

  itemAdded = output<MenuItem>();

  constructor(private cartService: CartService) {}


  addToCart(event: Event): void {
    event.stopPropagation(); // Prevent card click
    const item = this.menuItem();
    this.cartService.addToCart(item, 1);
    this.itemAdded.emit(item);
  }


  getCategoryIcon(categoryName: string): string {
    const name = categoryName.toLowerCase();
    const iconMap: { [key: string]: string } = {
      'main': '🍽️',
      'appetizer': '🥟',
      'dessert': '🍰',
      'side': '🍟',
      'drink': '🥤',
      'soup': '🍲',
      'salad': '🥗',
      'bread': '🥖'
    };
    return iconMap[name] || '🍴';
  }

  getStars(): { full: number[], half: boolean, empty: number[] } {
    const rating = this.menuItem().averageRating || 0;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return {
      full: Array(fullStars).fill(0),
      half: hasHalfStar,
      empty: Array(emptyStars).fill(0)
    };
  }

  getFormattedPrice(): string {
    return `$${this.menuItem().price.toFixed(2)}`;
  }

  isInCart(): boolean {
    const item = this.menuItem();
    return this.cartService.getCartItem(item.itemId) !== undefined;
  }

  getCartQuantity(): number {
    const item = this.menuItem();
    const cartItem = this.cartService.getCartItem(item.itemId);
    return cartItem?.quantity || 0;
  }
}
