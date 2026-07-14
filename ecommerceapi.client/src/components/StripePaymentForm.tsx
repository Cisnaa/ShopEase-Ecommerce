import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { checkout } from "../api/orderApi";
import { useToast } from "../contexts/ToastContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Props {
  clientSecret: string;
  total: number;
}

function StripePaymentForm({ clientSecret, total }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [paying, setPaying] = useState(false);

  async function handlePayment(e: React.FormEvent) {
    e.preventDefault();

    if (!stripe || !elements) {
      showToast("Stripe is not ready");
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      showToast("Card details missing");
      return;
    }

    try {
      setPaying(true);

      console.log("Client Secret:", clientSecret);

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      console.log("Stripe result:", result);

      if (result.error) {
        showToast(result.error.message || "Payment failed");
        return;
      }

      if (result.paymentIntent?.status === "succeeded") {
        const orderResult = await checkout();
        alert(orderResult)

        showToast("Payment successful. Order placed successfully.");

        window.dispatchEvent(new Event("cartUpdated"));

        navigate("/orders");
      } else {
        showToast("Payment was not completed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      showToast("Payment failed");
    } finally {
      setPaying(false);
    }
  }

  return (
    <form onSubmit={handlePayment} className="mt-8">
      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-2xl p-5">
        <CardElement />
      </div>

      <button
        type="submit"
        disabled={!stripe || paying}
        className="w-full mt-6 bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-bold hover:opacity-80 disabled:opacity-50"
      >
        {paying ? "Processing Payment..." : `Pay ₹${total}`}
      </button>
    </form>
  );
}

export default StripePaymentForm;