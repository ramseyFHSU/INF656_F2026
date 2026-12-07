import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import {
  Product,
  ProductApiResponse,
  ProductInput,
  ProductsApiResponse,
} from '../models/products';

const PRODUCTS_API_URL = '/api/v1/products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsApiResponse>(PRODUCTS_API_URL)
      .pipe(map((response) => response.data.products));
  }

  getProduct(id: string): Observable<Product> {
    return this.http
      .get<ProductApiResponse>(PRODUCTS_API_URL + '/' + id)
      .pipe(map((response) => response.data.product));
  }

  createProduct(productInput: ProductInput): Observable<Product> {
    return this.http
      .post<ProductApiResponse>(PRODUCTS_API_URL, productInput)
      .pipe(map((response) => response.data.product));
  }

  updateProduct(id: string, productInput: ProductInput): Observable<Product> {
    return this.http
      .patch<ProductApiResponse>(PRODUCTS_API_URL + '/' + id, productInput)
      .pipe(map((response) => response.data.product));
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(PRODUCTS_API_URL + '/' + id);
  }
}
