import { Routes } from '@angular/router';
import { ProductDetailPage } from './pages/product-detail-page';
import { ProductEditorPage } from './pages/product-editor-page';
import { ProductListPage } from './pages/product-list-page';
import { requireAuthGuard } from '../auth/auth.guard';

export const productRoutes: Routes = [
  // Fixed and longer paths come before paths with parameters.
  { path: 'products/new', component: ProductEditorPage, canActivate: [requireAuthGuard] },
  { path: 'products/:id/edit', component: ProductEditorPage, canActivate: [requireAuthGuard] },
  { path: 'products/:id', component: ProductDetailPage, canActivate: [requireAuthGuard] },
  { path: 'products', component: ProductListPage, canActivate: [requireAuthGuard] },
];
