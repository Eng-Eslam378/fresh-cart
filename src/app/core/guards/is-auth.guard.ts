import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../modules/auth/services/auth.service';
import { inject } from '@angular/core';

export const isAuthGuard: CanActivateFn = (route, state) => {
 
 const authGuard=inject(AuthService)
 const router=inject(Router)
 if(authGuard.isLoggedIn()){
  return true;
 }else{
  router.navigate(['/login']);
  return false;
 }
 
  
};
