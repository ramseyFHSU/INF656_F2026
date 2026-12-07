export interface Product {
  _id: string;
  title: string;
  icon?: string;
  location: string;
  price: number;
  description?: string;
  inStock?: boolean;
  ownerId?: string;
}

export interface ProductInput {
  title: string;
  icon?: string;
  location: string;
  price: number;
  description?: string;
  inStock: boolean;
}

export interface ProductsApiResponse {
  status: string;
  results: number;
  requestedAt: string;
  data: { products: Product[] };
}

export interface ProductApiResponse {
  status: string;
  data: { product: Product };
}
