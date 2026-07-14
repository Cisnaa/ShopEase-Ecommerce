import apiClient from "./apiClient";

export async function checkout() {
  const response = await apiClient.post("/Order/checkout");
  return response.data;
}

export async function getMyOrders() {
  const response = await apiClient.get("/Order/my-orders");
  return response.data.data;
}