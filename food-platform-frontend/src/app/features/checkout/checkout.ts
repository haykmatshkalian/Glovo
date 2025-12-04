import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { CustomerService } from '../../core/services/customer.service';
import { Order } from '../../core/models/order.model';
import { Customer } from '../../core/models/customer.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class CheckoutComponent implements OnInit {
  customer = signal<Customer | null>(null);

  cartItems = computed(() => this.cartService.items());
  totalPrice = computed(() => this.cartService.totalPrice());

  deliveryFee = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.deliveryFee : 0;
  });

  finalTotal = computed(() => {
    return this.totalPrice() + (this.deliveryFee() || 0);
  });

  restaurantId = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.restaurantId : null;
  });

  restaurantName = computed(() => {
    const items = this.cartItems();
    return items.length > 0 ? items[0].menuItem.restaurant.restaurantName : '';
  });

  // Form state
  isProcessing = signal<boolean>(false);
  orderPlaced = signal<boolean>(false);
  orderId = signal<number | null>(null);

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.cartItems().length === 0) {
      alert('Your cart is empty!');
      this.router.navigate(['/']);
      return;
    }

    this.loadCustomer();
  }

  loadCustomer(): void {
    this.customerService.getCustomerByID(1).subscribe({
      next: (customer) => {
        this.customer.set(customer);
      },
      error: (err) => {
        console.error('Error loading customer:', err);
        alert('Unable to load customer information. Please try again.');
      }
    });
  }

  placeOrder(): void {
    const customer = this.customer();
    const restId = this.restaurantId();
    const items = this.cartItems();

    if (!customer) {
      alert('Customer information not loaded. Please try again.');
      return;
    }

    if (!restId) {
      alert('Restaurant information not found. Please try again.');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty!');
      this.router.navigate(['/']);
      return;
    }

    this.isProcessing.set(true);

    const order: any = {
      customer: {
        customerId: customer.customerId,
        name: customer.name,
        address: customer.address,
        phone: customer.phone,
        registrationDate: customer.registrationDate
      },
      restaurant: {
        restaurantId: restId
      },
      orderDate: new Date().toISOString(),
      totalAmount: this.finalTotal(),
      status: 'pending',
      orderItems: items.map(cartItem => ({
        menuItem: {
          itemId: cartItem.menuItem.itemId,
          itemName: cartItem.menuItem.itemName,
          price: cartItem.menuItem.price,
          restaurant: {
            restaurantId: restId
          },
          category: {
            categoryId: cartItem.menuItem.category.categoryId,
            categoryName: cartItem.menuItem.category.categoryName
          }
        },
        quantity: cartItem.quantity,
        price: cartItem.menuItem.price
      }))
    };

    console.log('Submitting order:', order);

    this.orderService.createOrder(order).subscribe({
      next: (createdOrder) => {
        console.log('Order created successfully:', createdOrder);
        this.orderId.set(createdOrder.orderId);
        this.orderPlaced.set(true);
        this.cartService.clearCart();
        this.isProcessing.set(false);

        setTimeout(() => {
          this.router.navigate(['/profile']);
        }, 3000);
      },
      error: (err) => {
        console.error('Error placing order:', err);
        console.error('Error details:', err.error);
        alert('Failed to place order. Please check console for details and try again.');
        this.isProcessing.set(false);
      }
    });
  }

  goBackToCart(): void {
    this.router.navigate(['/cart']);
  }
}
