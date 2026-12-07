import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/products';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CurrencyPipe, NgClass, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  @Input() products: Product[] = [];
  @Input() isLoading = false;
  @Input() errorMessage = '';
  @Input() deletingId: string | null = null;

  @Output() refreshRequested = new EventEmitter<void>();
  @Output() deleteRequested = new EventEmitter<Product>();
}
