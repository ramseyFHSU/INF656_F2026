import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product, ProductApiResponse, ProductInput, ProductsApiResponse } from '../models/products';

// Angular's development proxy forwards /api requests to Express on port 3000.
const PRODUCTS_API_URL = '/api/v1/products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsApiResponse>(PRODUCTS_API_URL)
      .pipe(map((response) => response.data.products));
  }

  createProduct(productInput: ProductInput): Observable<Product> {
    return this.http
      .post<ProductApiResponse>(PRODUCTS_API_URL, productInput)
      .pipe(map((response) => response.data.product));
  }

  updateProduct(id: string, productInput: ProductInput): Observable<Product> {
    return this.http
      .patch<ProductApiResponse>(`${PRODUCTS_API_URL}/${id}`, productInput)
      .pipe(map((response) => response.data.product));
  }
}
