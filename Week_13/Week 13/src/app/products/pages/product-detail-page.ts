import { CurrencyPipe, NgClass } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/products';
import { ProductService } from '../data-access/product.service';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [CurrencyPipe, NgClass, RouterLink],
  templateUrl: './product-detail-page.html',
  styleUrl: './product-detail-page.css',
})
export class ProductDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);

  product = signal<Product | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');
  private productId = '';

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id') ?? '';
    if (!this.productId) {
      this.errorMessage.set('The product ID is missing from this address.');
      this.isLoading.set(false);
      return;
    }
    this.loadProduct();
  }

  loadProduct(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.productService
      .getProduct(this.productId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (product) => this.product.set(product),
        error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
      });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 404) {
        return 'The API could not find a product with this ID.';
      }
      return 'The product request failed (HTTP ' + error.status + ').';
    }
    return 'The product could not be loaded. Please try again.';
  }
}
