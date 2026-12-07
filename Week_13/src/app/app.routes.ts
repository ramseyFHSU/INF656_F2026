import { Routes } from '@angular/router';
import { NotFoundPage } from './not-found-page';
import { productRoutes } from './products/product.routes';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  ...productRoutes,
  { path: '**', component: NotFoundPage },
];
