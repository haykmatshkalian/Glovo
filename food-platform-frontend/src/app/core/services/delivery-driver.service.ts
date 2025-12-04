import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {DeliveryDriver} from '../models/delivery-driver.model';

@Injectable({
  providedIn: 'root'
})

export class DriverService {
  private apiURL = 'http://localhost:1110/drivers';

  constructor(private http: HttpClient) { }

  getAllDrivers():Observable<DeliveryDriver[]>{
    return this.http.get<DeliveryDriver[]>(this.apiURL);
  }

  getDriverByID(id:number): Observable<DeliveryDriver>{
    return this.http.get<DeliveryDriver>(`${this.apiURL}/${id}`);
  }

  createDriver(driver:DeliveryDriver): Observable<DeliveryDriver>{
    return this.http.post<DeliveryDriver>(this.apiURL, driver);
  }

  updateDriver(id:number, driver:DeliveryDriver):Observable<DeliveryDriver>{
    return this.http.put<DeliveryDriver>(`${this.apiURL}/${id}`, driver);
  }

  deleteDriverById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
