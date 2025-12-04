import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CustomerService } from '../../core/services/customer.service';
import { OrderService } from '../../core/services/order.service';
import { Customer } from '../../core/models/customer.model';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class ProfileComponent implements OnInit {
  customer = signal<Customer | null>(null);

  allOrders = signal<Order[]>([]);

  isLoading = signal<boolean>(true);

  public currentDate: Date = new Date();

  pendingOrders = computed(() =>
    this.allOrders().filter(order =>
      order.status.toLowerCase() === 'pending'
    )
  );

  confirmedOrders = computed(() =>
    this.allOrders().filter(order =>
      order.status.toLowerCase() === 'confirmed'
    )
  );

  preparingOrders = computed(() =>
    this.allOrders().filter(order =>
      order.status.toLowerCase() === 'preparing'
    )
  );

  deliveredOrders = computed(() =>
    this.allOrders().filter(order =>
      order.status.toLowerCase() === 'delivered'
    )
  );

  totalOrders = computed(() => this.allOrders().length);
  totalSpent = computed(() =>
    this.allOrders().reduce((sum, order) => sum + order.totalAmount, 0)
  );

  constructor(
    private customerService: CustomerService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadCustomerData();
    this.loadOrders();
  }

  loadCustomerData(): void {
    this.customerService.getCustomerByID(1).subscribe({
      next: (customer) => {
        this.customer.set(customer);
      },
      error: (err) => {
        console.error('Error loading customer:', err);
      }
    });
  }

  loadOrders(): void {
    this.isLoading.set(true);

    this.orderService.getAllOrders().subscribe({
      next: (orders) => {
        const customerOrders = orders.filter(order =>
          order.customer.customerId === 1
        );
        this.allOrders.set(customerOrders);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.isLoading.set(false);
      }
    });
  }

  getStatusColor(status: string): string {
    const colorMap: { [key: string]: string } = {
      'pending': 'status-pending',
      'confirmed': 'status-confirmed',
      'preparing': 'status-preparing',
      'delivered': 'status-delivered'
    };
    return colorMap[status.toLowerCase()] || 'status-default';
  }

  getStatusIcon(status: string): string {
    const iconMap: { [key: string]: string } = {
      'pending': '⏳',
      'confirmed': '✓',
      'preparing': '👨‍🍳',
      'delivered': '✅'
    };
    return iconMap[status.toLowerCase()] || '📦';
  }

  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatMemberSince(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  }
}
