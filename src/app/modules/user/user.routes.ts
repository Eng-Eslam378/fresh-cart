import {Routes } from "@angular/router";
import { UserLayoutComponent } from "../../layouts/user-layout/user-layout.component";
import { PRODUCTS_ROUTES } from "./products/product.routes";
import { isAuthGuard } from "../../core/guards/is-auth.guard";
import { CART_ROUTES } from "./cart/cart.routes";
import { ORDER_ROUTES } from "./orders/order.routes";
import { HOME_ROUTES } from "./home/home.routes";
import { CATEGORIES_ROUTES } from "./categories/categories.routes";
import { BRANDS_ROUTES } from "./brands/brands.routes";


export const USER_ROUTE:Routes = [
    
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      ...HOME_ROUTES,
      ...PRODUCTS_ROUTES,
      ...CART_ROUTES,
      ...ORDER_ROUTES,
      ...CATEGORIES_ROUTES,
      ...BRANDS_ROUTES,
      
    ]
  }

]
