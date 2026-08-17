import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }
  getAllProducts():Observable <any> {
    return this.http.get(environment.apiUrl+'products');
  }

  getAllProductsById(id:string):Observable <any> {
    return this.http.get(environment.apiUrl+'products/'+id);
  }
}
