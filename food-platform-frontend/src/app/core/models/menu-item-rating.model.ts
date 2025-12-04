import{Customer} from './customer.model'
import{MenuItem} from './menu-item.model';
import{Order} from './order.model';

export interface MenuItemRating {
  ratingId: number;
  ratingValue:number;
  reviewComment:string;
  ratingTime: Date;
  customer:Customer;
  menuItem:MenuItem;
  order:Order;
}
