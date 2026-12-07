export interface Product {
  _id: string;
  title: string;
  icon?: string;
  location: string;
  price: number;
  description?: string;
  inStock?: boolean;
}

// The browser sends product details without _id. MongoDB creates the ID.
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
  data: {
    products: Product[];
  };
}

// POST and PATCH return one saved product inside data.product.
export interface ProductApiResponse {
  status: string;
  data: {
    product: Product;
  };
}
