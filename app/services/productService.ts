import { apiFetch } from "./api";
import type { Product, ProductResponse } from "../types/product";

// Get all products
export async function getProducts(): Promise<ProductResponse> {
  return await apiFetch<ProductResponse>("/products");
}

// Get single product
export async function getProduct(id: number | string): Promise<Product> {
  return await apiFetch<Product>(`/products/${id}`);
}

// Search products
export async function searchProducts(
  query: string
): Promise<ProductResponse> {
  return await apiFetch<ProductResponse>(
    `/products/search?q=${encodeURIComponent(query)}`
  );
}