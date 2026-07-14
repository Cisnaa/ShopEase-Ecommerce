import { useEffect, useState } from "react";
import { getCart, removeCartItem, updateQuantity } from "../../api/cartApi";
import { useToast } from "../../contexts/ToastContext";
import { useNavigate } from "react-router-dom";

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  total: number;
}

function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function loadCart() {
    try {
      const data = await getCart();
      setItems(data);
    } catch {
      showToast("Failed to load cart");
    } finally {
      setLoading(false);
    }
  }

  async function changeQuantity(cartItemId: number, quantity: number) {
  if (quantity < 1) return;

  await updateQuantity(cartItemId, quantity);

  window.dispatchEvent(new Event("cartUpdated"));

  loadCart();
}

  async function handleRemove(id: number) {
  await removeCartItem(id);

  showToast("Item removed");

  window.dispatchEvent(new Event("cartUpdated"));

  loadCart();
}


  useEffect(() => {
    loadCart();
  }, []);

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-xl font-semibold text-gray-900 dark:text-white">
        Loading cart...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-10 text-center">
          <p className="text-gray-500 dark:text-gray-300 text-lg">
            Your cart is empty.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {item.productName}
                </h2>

                <p className="text-gray-500 dark:text-gray-300 mt-1">
                  Price: ₹{item.price}
                </p>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => changeQuantity(item.id, item.quantity - 1)}
                    className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition"
                  >
                    -
                  </button>

                  <span className="font-bold text-lg text-gray-900 dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => changeQuantity(item.id, item.quantity + 1)}
                    className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-left md:text-right">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{item.total}
                </h3>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="mt-4 border border-red-500 text-red-500 px-5 py-2 rounded-xl hover:bg-red-500 hover:text-white transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Total: ₹{grandTotal}
            </h2>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-black text-white px-8 py-3 rounded-2xl font-bold hover:bg-gray-800"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;