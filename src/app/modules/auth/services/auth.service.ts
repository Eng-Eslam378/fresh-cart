import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient ,private router: Router) { }
  register(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/auth/signup', data)
  } 
  login(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/auth/signin', data)
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(environment.apiUrl + '/auth/forgotPasswords', { email })
  }

  verifyResetCode(resetCode: string): Observable<any> {
    return this.http.post(environment.apiUrl + '/auth/verifyResetCode', { resetCode })
  }

  resetPassword(newPassword: string): Observable<any> {
    return this.http.put(environment.apiUrl + '/users/changeMyPassword', { password: newPassword, rePassword: newPassword })
  }

  decodeToken(){
    try{
    const decoded = jwtDecode(localStorage.getItem('token')!);

      console.log(decoded);
    }catch{
      this.isLoggedOut();
   
    }

  }
  saveToken(token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
}

getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  } else {
    return null;
  }
}

isLoggedIn(): boolean {
  return !!this.getToken();
}
 isLoggedOut() {
    if (typeof window !== 'undefined') {
      this.router.navigate(['/login']);
    localStorage.clear();
    }
 }
} 
