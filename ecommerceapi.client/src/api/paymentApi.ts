import apiClient from "./apiClient";

export async function createPaymentIntent(amount: number) {
  const response = await apiClient.post("/Payment/create-payment-intent", {
    amount,
  });

  return response.data;
}