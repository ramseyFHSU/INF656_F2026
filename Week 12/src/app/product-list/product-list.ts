import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/products';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CurrencyPipe, NgClass],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  @Input() products: Product[] = [];
  @Input() isLoading = false;
  @Input() errorMessage = '';

  @Output() refreshRequested = new EventEmitter<void>();
  @Output() editRequested = new EventEmitter<Product>();
}
