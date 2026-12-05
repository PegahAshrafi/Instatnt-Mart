import { apiClient } from "./client";
import type { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<{ products: Product[] }>(
    "/products?sort=rating",
  );
  return response.data.products;
};
