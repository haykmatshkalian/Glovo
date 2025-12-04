import {MenuItem} from './menu-item.model';
import {Order} from './order.model';


export interface OrderItem{
  orderItemId: number;
  order:Order;
  menuItem:MenuItem;
  quantity:number;
  price:number;
}
