import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { CategoriesResponse } from '../models/category.interface';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<CategoriesResponse> {
    return this.http.get<CategoriesResponse>(environment.apiUrl + 'categories');
  }
}
