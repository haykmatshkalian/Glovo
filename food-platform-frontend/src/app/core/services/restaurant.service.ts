import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Restaurant} from '../models/restaurant.model';

@Injectable({
  providedIn: 'root'
})

export class RestaurantService {
  private apiURL = 'http://localhost:1110/restaurants';

  constructor(private http: HttpClient) { }

  getAllRestaurants(){
    return this.http.get<Restaurant[]>(`${this.apiURL}`);
  }

  getRestaurantById(id:number){
    return this.http.get<Restaurant>(`${this.apiURL}/${id}`);
  }

  updateRestaurant(id:number, restaurant:Restaurant){
    return this.http.put<Restaurant>(`${this.apiURL}/${id}`, restaurant);
  }

  deleteRestaurantById(id:number){
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }

}
