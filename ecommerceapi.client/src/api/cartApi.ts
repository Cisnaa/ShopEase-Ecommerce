import apiClient from "./apiClient";

export async function addToCart(productId: number, quantity: number = 1) {
  const response = await apiClient.post("/Cart", {
    productId,
    quantity
  });

  return response.data;
}

export async function getCart() {
  const response = await apiClient.get("/Cart");
  return response.data.data;
}

export async function updateQuantity(
  cartItemId: number,
  quantity: number
) {
  const response = await apiClient.put("/Cart", {
    cartItemId,
    quantity,
  });

  return response.data;
}

export async function removeCartItem(cartItemId: number) {
  const response = await apiClient.delete(`/Cart/${cartItemId}`);
  return response.data;
}