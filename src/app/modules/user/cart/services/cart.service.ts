import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { AuthService } from '../../../auth/services/auth.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  constructor(private http: HttpClient, private authservice: AuthService) { }

  addProductToCart(productId: string): Observable<any> {
    return this.http.post(environment.apiUrl + 'cart', { productId }).pipe(
      tap((res: any) => this.cartCount.next(res.numOfCartItems))
    );
  }

  updateQuantity(productId: string, count: number): Observable<any> {
    return this.http.put(environment.apiUrl + `cart/${productId}`, { count }).pipe(
      tap((res: any) => this.cartCount.next(res.numOfCartItems))
    );
  }

  getLoggedUserCart(): Observable<any> {
    return this.http.get(environment.apiUrl + 'cart').pipe(
      tap((res: any) => this.cartCount.next(res.numOfCartItems))
    );
  }

  removeItem(productId: string): Observable<any> {
    return this.http.delete(environment.apiUrl + `cart/${productId}`).pipe(
      tap((res: any) => this.cartCount.next(res.numOfCartItems))
    );
  }

  clearCart(): Observable<any> {
    return this.http.delete(environment.apiUrl + 'cart').pipe(
      tap(() => this.cartCount.next(0))
    );
  }
}
