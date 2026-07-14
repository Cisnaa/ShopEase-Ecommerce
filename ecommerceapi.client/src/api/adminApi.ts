import apiClient from "./apiClient";

export async function getDashboardStats() {
  const response = await apiClient.get("/Admin/stats");
  return response.data.data;
}

export async function getUsers() {
  const response = await apiClient.get("/Admin/users");
  return response.data.data;
}

export async function getAdminProducts() {
  const response = await apiClient.get("/Product");
  return response.data.data;
}

export async function createProduct(product: {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: number;
}) {
  const response = await apiClient.post("/Product", product);
  return response.data;
}

export async function deleteProduct(id: number) {
  const response = await apiClient.delete(`/Product/${id}`);
  return response.data;
}

export async function getCategories() {
  const response = await apiClient.get("/Category");
  return response.data.data;
}

export async function createCategory(category: {
  name: string;
  imageUrl: string;
}) {
  const response = await apiClient.post("/Category", category);
  return response.data;
}

export async function deleteCategory(id: number) {
  const response = await apiClient.delete(`/Category/${id}`);
  return response.data;
}

export async function getAllOrders() {
  const response = await apiClient.get("/Order");
  return response.data.data;
}

export async function updateProduct(
  id: number,
  product: {
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    categoryId: number;
  }
) {
  const response = await apiClient.put(`/Product/${id}`, product);
  return response.data;
}

export async function updateCategory(
  id: number,
  category: { name: string; imageUrl: string }
) {
  const response = await apiClient.put(`/Category/${id}`, category);
  return response.data;
}
export async function updateOrderStatus(orderId: number, status: string) {
  const response = await apiClient.put(
    `/Order/${orderId}/status`,
    JSON.stringify(status),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}