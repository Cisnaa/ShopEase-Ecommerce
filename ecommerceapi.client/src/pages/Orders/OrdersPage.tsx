import { useEffect, useState } from "react";
import { getMyOrders } from "../../api/orderApi";
import { useToast } from "../../contexts/ToastContext";
import SkeletonBox from "../../components/common/SkeletonBox";

interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  createdDate: string;
}

function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  async function loadOrders() {
    try {
      const data = await getMyOrders();
      setOrders(data);
    } catch {
      showToast("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-5">
      {[...Array(4)].map((_, i) => (
        <SkeletonBox
          key={i}
          className="h-36 w-full"
        />
      ))}
    </div>
  );
}

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-10 text-center">
          <p className="text-gray-500 dark:text-gray-300">
            No orders found.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-6"
              key={order.id}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Order #{order.id}
              </h2>

              <p className="text-gray-500 dark:text-gray-300 mt-2">
                Status: {order.status}
              </p>

              <p className="text-blue-600 font-bold mt-2">
                Total: ₹{order.totalAmount}
              </p>

              <p className="text-gray-500 dark:text-gray-300 mt-2">
                Date: {new Date(order.createdDate).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;