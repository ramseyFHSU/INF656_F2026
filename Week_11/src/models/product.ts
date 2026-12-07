export interface Product {
  _id: string;
  title: string;
  icon?: string;
  location: string;
  price: number;
  description?: string;
  inStock?: boolean;
}

export interface ProductsApiResponse {
  status: string;
  results: number;
  requestedAt: string;
  data: {
    products: Product[];
  };
}
