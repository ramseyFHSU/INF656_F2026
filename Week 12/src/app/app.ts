import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/products';
import { ProductService } from '../services/product.service';
import { ProductForm } from './product-form/product-form';
import { ProductList } from './product-list/product-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductForm, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly productService = inject(ProductService);

  products = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  editingProduct = signal<Product | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.productService
      .getProducts()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (products) => {
          this.products.set(products);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error));
        },
      });
  }

  startEditing(product: Product): void {
    this.editingProduct.set(product);
  }

  cancelEdit(): void {
    this.editingProduct.set(null);
  }

  onProductSaved(): void {
    this.editingProduct.set(null);
    this.loadProducts();
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string') {
        return apiMessage;
      }
      return `The product list request failed (HTTP ${error.status}). Check that the API is running.`;
    }

    return 'The products could not be loaded. Please try again.';
  }
}
