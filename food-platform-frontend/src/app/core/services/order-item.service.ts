import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {OrderItem} from '../models/order-item.model';

@Injectable({
  providedIn: 'root'
})

export class OrderItemService {
  private apiURL = 'http://localhost:1110/order-items';

  constructor(private http: HttpClient) { }

  getAllOrderItems(){
    return this.http.get<OrderItem[]>(`${this.apiURL}`);
  }

  getOrderItemById(id:number){
    return this.http.get<OrderItem>(`${this.apiURL}/${id}`);
  }

  updateOrderItem(id:number, orderItem:OrderItem){
    return this.http.put<OrderItem>(`${this.apiURL}/${id}`, orderItem);
  }

  deleteOrderItemById(id:number){
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }

}
