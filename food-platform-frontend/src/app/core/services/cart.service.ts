import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = signal<CartItem[]>([]);


  items = computed(() => this.cartItems());

  totalItems = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) =>
      sum + (item.menuItem.price * item.quantity), 0
    )
  );


  currentRestaurantId = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.restaurantId : null;
  });

  constructor() {}


  addToCart(menuItem: MenuItem, quantity: number = 1): void {
    const currentItems = this.cartItems();
    const newCardItem = {menuItem, quantity};
    this.cartItems.set([...currentItems, newCardItem]);


    if (currentItems.length > 0) {
      const firstRestaurantId = currentItems[0].menuItem.restaurant.restaurantId;
      if (menuItem.restaurant.restaurantId !== firstRestaurantId) {
        const confirmClear = confirm(
          'Your cart contains items from another restaurant. Clear cart and add this item?'
        );
        if (confirmClear) {
          this.clearCart();
        } else {
          return;
        }
      }
    }


    const existingItemIndex = currentItems.findIndex(
      item => item.menuItem.itemId === menuItem.itemId
    );

    if (existingItemIndex > -1) {

      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItems.set(updatedItems);
    } else {

      this.cartItems.set([...currentItems, { menuItem, quantity }]);
    }
  }


  removeFromCart(itemId: number): void {
    const updatedItems = this.cartItems().filter(
      item => item.menuItem.itemId !== itemId
    );
    this.cartItems.set(updatedItems);
  }


  updateQuantity(itemId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }

    const updatedItems = this.cartItems().map(item =>
      item.menuItem.itemId === itemId
        ? { ...item, quantity }
        : item
    );
    this.cartItems.set(updatedItems);
  }


  clearCart(): void {
    this.cartItems.set([]);
  }


  getCartItem(itemId: number): CartItem | undefined {
    return this.cartItems().find(item => item.menuItem.itemId === itemId);
  }
}
