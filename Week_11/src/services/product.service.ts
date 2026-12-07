import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product, ProductsApiResponse } from '../models/product';

const PRODUCTS_API_URL = 'http://localhost:3000/api/v1/products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsApiResponse>(PRODUCTS_API_URL)
      .pipe(map((response) => response.data.products));
  }
}
