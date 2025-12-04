import { Routes } from '@angular/router';
import { HomeComponent } from '../app/features/home/home';
import { RestaurantDetailComponent } from '../app/features/restaurant-detail/restaurant-detail';
import { CartComponent } from '../app/features/cart/cart';
import { CheckoutComponent } from '../app/features/checkout/checkout';
import { ProfileComponent } from '../app/features/profile/profile';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home - Food Delivery'
  },
  {
    path: 'restaurant/:id',
    component: RestaurantDetailComponent,
    title: 'Restaurant Menu'
  },
  {
    path: 'cart',
    component: CartComponent,
    title: 'Shopping Cart'
  },
  {
    path: 'checkout',
    component: CheckoutComponent,
    title: 'Checkout'
  },
  {
    path: 'profile',
    component: ProfileComponent,
    title: 'My Profile'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
