import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { BrandsResponse } from '../models/brand.interface';

@Injectable({
  providedIn: 'root'
})
export class BrandsService {

  constructor(private http: HttpClient) { }

  getAllBrands(): Observable<BrandsResponse> {
    return this.http.get<BrandsResponse>(environment.apiUrl + 'brands');
  }
}
