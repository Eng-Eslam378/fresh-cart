import { Routes } from "@angular/router";


export const AUTH_ROUTES: Routes = [
    {path:'', redirectTo: 'login', pathMatch: 'full'},
    {path: 'register', loadComponent: () => import('./pages/register/register.component').then((c) => c.RegisterComponent) , title: 'Register'},
    {path: 'login' ,loadComponent:()=>import('./pages/login/login.component').then((c)=>c.LoginComponent), title:'login'},
    {path: 'forgot-password', loadComponent: () => import('./pages/forgot-password/forgot-password.component').then((c) => c.ForgotPasswordComponent), title:'Forgot Password'}
    
]