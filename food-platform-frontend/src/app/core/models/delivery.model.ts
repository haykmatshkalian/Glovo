import {Order} from './order.model';
import {DeliveryDriver} from './delivery-driver.model';

export interface Delivery {
    deliveryId: number;
    order: Order;
    driver: DeliveryDriver;
    pickupTime: Date;
    deliveryTime: Date;
}

