import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ListProdect } from './features/shop/list-prodect/list-prodect';
import { Categories } from './features/shop/categories/categories';
import { Cart } from './features/cart/cart';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'product', component: ListProdect },
  { path: 'product/:id', component: ListProdect },
  { path: 'category', component: Categories },
  {path: 'cart',component:Cart,canActivate:[authGuard]}
];
