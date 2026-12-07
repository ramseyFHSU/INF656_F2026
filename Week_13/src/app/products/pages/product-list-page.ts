import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/products';
import { ProductService } from '../data-access/product.service';
import { ProductList } from '../components/product-list/product-list';

@Component({
  selector: 'app-product-list-page',
  standalone: true,
  imports: [ProductList],
  templateUrl: './product-list-page.html',
  styleUrl: './product-list-page.css',
})
export class ProductListPage implements OnInit {
  private readonly productService = inject(ProductService);

  products = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  deleteErrorMessage = signal('');
  successMessage = signal('');
  deletingId = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.deleteErrorMessage.set('');

    this.productService
      .getProducts()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (products) => this.products.set(products),
        error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
      });
  }

  deleteProduct(product: Product): void {
    const confirmed = window.confirm('Delete "' + product.title + '"? This cannot be undone.');
    if (!confirmed) {
      return;
    }

    this.deletingId.set(product._id);
    this.deleteErrorMessage.set('');
    this.successMessage.set('');

    this.productService
      .deleteProduct(product._id)
      .pipe(finalize(() => this.deletingId.set(null)))
      .subscribe({
        next: () => {
          this.loadProducts();
          this.successMessage.set('"' + product.title + '" was deleted.');
        },
        error: (error: unknown) => this.deleteErrorMessage.set(this.getErrorMessage(error)),
      });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string') {
        return apiMessage;
      }
      return 'The request failed (HTTP ' + error.status + '). Check the API and try again.';
    }

    return 'The request could not be completed. Please try again.';
  }
}
