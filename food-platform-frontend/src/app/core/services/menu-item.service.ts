import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MenuItem} from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})

export class MenuItemService {
  private apiURL = 'http://localhost:1110/menu-items';

  constructor(private http: HttpClient) { }

  getAllMenuItems():Observable<MenuItem[]>{
    return this.http.get<MenuItem[]>(this.apiURL);
  }

  getMenuItemByID(id:number): Observable<MenuItem>{
    return this.http.get<MenuItem>(`${this.apiURL}/${id}`);
  }

  createMenuItem(menuItem:MenuItem): Observable<MenuItem>{
    return this.http.post<MenuItem>(this.apiURL, menuItem);
  }

  updateMenuItem(id:number, menuItem:MenuItem):Observable<MenuItem>{
    return this.http.put<MenuItem>(`${this.apiURL}/${id}`, menuItem);
  }

  deleteMenuItemById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }


}
