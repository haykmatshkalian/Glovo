import {Customer} from './customer.model';
import {Restaurant} from './restaurant.model';
import {OrderItem} from './order-item.model';

export interface Order {
  orderId:number;
  customer:Customer;
  restaurant:Restaurant;
  orderDate:Date;
  totalAmount:number;
  status:string;
  orderItems:OrderItem[];
}

