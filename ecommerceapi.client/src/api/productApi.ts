import apiClient from "./apiClient";
import type { Product } from "../types/product";

export async function getProducts() {
  const response = await apiClient.get("/Product");
  return response.data.data as Product[];
}
export async function getProductById(id: number) {
  const response = await apiClient.get(`/Product/${id}`);
  return response.data.data;
}