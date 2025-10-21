export interface Product {
  id: number | string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CreateProductRequest {
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface UpdateProductRequest {
  title?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export type SortOption =
  | "price_asc"
  | "price_desc"
  | "rating_asc"
  | "rating_desc"
  | "none";

export interface ProductsState {
  items: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  sortBy: SortOption;
}
