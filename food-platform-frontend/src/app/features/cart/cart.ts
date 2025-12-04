import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  
  cartItems = computed(() => this.cartService.items());
  totalItems = computed(() => this.cartService.totalItems());
  totalPrice = computed(() => this.cartService.totalPrice());

  
  restaurantName = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.restaurantName : '';
  });

  deliveryFee = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.deliveryFee : 0;
  });

  
  finalTotal = computed(() => {
    return this.totalPrice() + (this.deliveryFee() || 0);
  });

  constructor(
    public cartService: CartService,
    private router: Router
  ) {}

  
  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(
      item.menuItem.itemId,
      item.quantity + 1
    );
  }

  
  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(
        item.menuItem.itemId,
        item.quantity - 1
      );
    }
  }

  
  removeItem(item: CartItem): void {
    const confirmRemove = confirm(
      `Remove ${item.menuItem.itemName} from cart?`
    );
    if (confirmRemove) {
      this.cartService.removeFromCart(item.menuItem.itemId);
    }
  }

  
  clearCart(): void {
    const confirmClear = confirm('Clear all items from cart?');
    if (confirmClear) {
      this.cartService.clearCart();
    }
  }

  
  proceedToCheckout(): void {
    if (this.cartItems().length > 0) {
      this.router.navigate(['/checkout']);
    }
  }

  
  continueShopping(): void {
    const items = this.cartItems();
    if (items.length > 0) {
      const restaurantId = items[0].menuItem.restaurant.restaurantId;
      this.router.navigate(['/restaurant', restaurantId]);
    } else {
      this.router.navigate(['/']);
    }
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
}
