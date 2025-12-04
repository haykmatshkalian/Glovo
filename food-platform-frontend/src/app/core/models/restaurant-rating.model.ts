import {Restaurant} from './restaurant.model';
import {Customer} from './customer.model';
import {Order} from './order.model';

export interface RestaurantRating {
  ratingId:number;
  ratingValue:number;
  reviewComment:string;
  ratingTime:Date;
  customer:Customer;
  restaurant:Restaurant;
  order:Order;
}
