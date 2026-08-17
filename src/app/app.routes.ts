import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AUTH_ROUTES } from './modules/auth/auth.routes';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { PRODUCTS_ROUTES } from './modules/user/products/product.routes';
import { USER_ROUTE } from './modules/user/user.routes';
import { isAuthGuard } from './core/guards/is-auth.guard';
import { isLoggedInGuard } from './core/guards/is-logged-in.guard';

export const routes: Routes = [
    {path:'',
    loadChildren:()=>import('./modules/user/user.routes').then((c)=>c.USER_ROUTE)
    ,canActivate:[isAuthGuard]
},

{path: '',component:AuthLayoutComponent,
    children: AUTH_ROUTES,
    canActivate: [isLoggedInGuard]
    

},






{path:'**',
    loadComponent:()=>import('./shared/components/not-found/not-found.component').then((c)=>c.NotFoundComponent)
}

];
