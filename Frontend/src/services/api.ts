import axios from "axios";
import { Product, CreateProductRequest } from "../types/product";

const API_BASE = "http://localhost:8000/api";

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const productsApi = {
  getAll: () => api.get<Product[]>("/products"),

  getById: (id: string | number) => api.get<Product>(`/products/${id}`),

  create: (productData: CreateProductRequest) =>
    api.post<Product>("/products", productData),

  update: (id: string | number, productData: Partial<Product>) =>
    api.put<Product>(`/products/${id}`, productData),

  delete: (id: string | number) => api.delete(`/products/${id}`),

  getCategories: () => api.get<string[]>("/products/categories"),

  getByCategory: (category: string) =>
    api.get<Product[]>(`/products/category/${category}`),
};
