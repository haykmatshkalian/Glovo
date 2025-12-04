import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Delivery} from '../models/delivery.model';

@Injectable({
  providedIn: 'root'
})

export class DeliveryService {
  private apiURL = 'http://localhost:1110/deliveries';

  constructor(private http: HttpClient) { }

  getAllDeliveries():Observable<Delivery[]>{
    return this.http.get<Delivery[]>(this.apiURL);
  }

  getDeliveryByID(id:number): Observable<Delivery>{
    return this.http.get<Delivery>(`${this.apiURL}/${id}`);
  }

  createDelivery(delivery:Delivery): Observable<Delivery>{
    return this.http.post<Delivery>(this.apiURL, delivery);
  }

  updateDelivery(id:number, delivery:Delivery):Observable<Delivery>{
    return this.http.put<Delivery>(`${this.apiURL}/${id}`, delivery);
  }

  deleteDeliveryById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }


}
