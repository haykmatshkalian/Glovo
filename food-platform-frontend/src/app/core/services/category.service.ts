import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Category} from '../models/category.model';


@Injectable({
  providedIn: 'root'
})

export class CategoryService {
  private apiURL = 'http://localhost:1110/categories';

  constructor(private http: HttpClient) { }

  getAllCategories():Observable<Category[]>{
    return this.http.get<Category[]>(this.apiURL);
  }

  getCategoryByID(id:number): Observable<Category>{
    return this.http.get<Category>(`${this.apiURL}/${id}`);
  }

  createCategory(category:Category): Observable<Category>{
    return this.http.post<Category>(this.apiURL, category);
  }

  updateCategory(id:number, category:Category):Observable<Category>{
    return this.http.put<Category>(`${this.apiURL}/${id}`, category);
  }

  deleteCategoryById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }


}
