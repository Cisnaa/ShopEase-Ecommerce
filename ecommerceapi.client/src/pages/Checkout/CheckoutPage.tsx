import { useEffect, useState } from "react";
import { getCart } from "../../api/cartApi";
import { createPaymentIntent } from "../../api/paymentApi";
import { useToast } from "../../contexts/ToastContext";
import SkeletonBox from "../../components/common/SkeletonBox";
import StripePaymentForm from "../../components/StripePaymentForm";

interface CartItem {
  id: number;
  productName: string;
  price: number;
  quantity: number;
  total: number;
}

function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);

  const { showToast } = useToast();

  async function loadCheckout() {
    try {
      const data = await getCart();
      setItems(data);

      const totalAmount = data.reduce(
        (sum: number, item: CartItem) => sum + item.total,
        0
      );

      if (totalAmount > 0) {
        const paymentData = await createPaymentIntent(totalAmount * 100);
        setClientSecret(paymentData.clientSecret);
      }
    } catch {
      showToast("Failed to load checkout");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCheckout();
  }, []);

  const total = items.reduce((sum, item) => sum + item.total, 0);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <SkeletonBox className="h-96 w-full" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-10 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Your cart is empty
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900 dark:text-white">
        Checkout
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b border-gray-200 dark:border-gray-700 py-4"
          >
            <div>
              <h2 className="font-bold text-gray-900 dark:text-white">
                {item.productName}
              </h2>
              <p className="text-gray-500 dark:text-gray-300">
                ₹{item.price} × {item.quantity}
              </p>
            </div>

            <h3 className="font-bold text-gray-900 dark:text-white">
              ₹{item.total}
            </h3>
          </div>
        ))}

        <div className="flex justify-between mt-6 text-2xl font-extrabold text-gray-900 dark:text-white">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {clientSecret ? (
          <StripePaymentForm clientSecret={clientSecret} total={total} />
        ) : (
          <p className="text-gray-500 dark:text-gray-300 mt-6">
            Preparing payment...
          </p>
        )}
      </div>
    </div>
  );
}

export default CheckoutPage;