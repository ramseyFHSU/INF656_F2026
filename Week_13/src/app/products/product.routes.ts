import { Routes } from '@angular/router';
import { ProductDetailPage } from './pages/product-detail-page';
import { ProductEditorPage } from './pages/product-editor-page';
import { ProductListPage } from './pages/product-list-page';

export const productRoutes: Routes = [
  // Fixed and longer paths come before paths with parameters.
  { path: 'products/new', component: ProductEditorPage },
  { path: 'products/:id/edit', component: ProductEditorPage },
  { path: 'products/:id', component: ProductDetailPage },
  { path: 'products', component: ProductListPage },
];
