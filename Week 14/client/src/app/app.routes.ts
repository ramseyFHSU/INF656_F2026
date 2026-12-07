import { Routes } from '@angular/router';
import { NotFoundPage } from './not-found-page';
import { authRoutes } from './auth/auth.routes';
import { productRoutes } from './products/product.routes';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  ...authRoutes,
  ...productRoutes,
  { path: '**', component: NotFoundPage },
];
