import { Restaurant } from './restaurant.model';

export interface RestaurantHours {
  id: RestaurantHoursId;
  openTime: string;
  closeTime: string;
}

export interface RestaurantHoursId {
  restaurant: Restaurant;
  dayOfWeek: string;
}
