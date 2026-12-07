import { Component, signal, OnInit, inject } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly productService = inject(ProductService);

  products = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.productService
      .getProducts()
      .pipe(
        finalize(() => {
          this.isLoading.set(false);

          console.log('Request finished; isLoading:', this.isLoading);
        }),
      )
      .subscribe({
        next: (products) => {
          console.log('Products received by Angular:', products);
          this.products.set(products);
        },
        error: (error: unknown) => {
          console.error('Angular API error:', error);
          this.errorMessage.set(this.getErrorMessage(error));
        },
      });
  }
  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string') {
        return apiMessage;
      }
      return `The Product request failed (HTTP ${error.status}). Check that the API is running`;
    }

    return 'The products could not be loaded. Please try again.';
  }
}
