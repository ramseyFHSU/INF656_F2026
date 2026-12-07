import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/products';
import { ProductService } from '../data-access/product.service';
import { ProductForm } from '../components/product-form/product-form';

@Component({
  selector: 'app-product-editor-page',
  standalone: true,
  imports: [ProductForm, RouterLink],
  templateUrl: './product-editor-page.html',
  styleUrl: './product-editor-page.css',
})
export class ProductEditorPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  productToEdit = signal<Product | null>(null);
  isLoading = signal(false);
  errorMessage = signal('');
  private productId = '';

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.productId) {
      this.loadProduct();
    }
  }

  loadProduct(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.productService
      .getProduct(this.productId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (product) => this.productToEdit.set(product),
        error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
      });
  }

  onProductSaved(): void {
    this.router.navigate(['/products']);
  }

  onEditCancelled(): void {
    if (this.productId) {
      this.router.navigate(['/products', this.productId]);
      return;
    }
    this.router.navigate(['/products']);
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
