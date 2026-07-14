import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../api/adminApi";
import { useToast } from "../../contexts/ToastContext";
import SkeletonBox from "../../components/common/SkeletonBox";

interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  createdDate: string;
}

function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  async function loadOrders() {
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch {
      showToast("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(orderId: number, status: string) {
    try {
      await updateOrderStatus(orderId, status);
      showToast("Order status updated");
      loadOrders();
    } catch {
      showToast("Failed to update status");
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <SkeletonBox className="h-96 w-full" />
      </div>
    );
  }

  const statusClass = (status: string) => {
    if (status === "Paid") return "bg-[#D4AF37]/10 text-[#D4AF37]";
    if (status === "Processing") return "bg-gray-100 text-gray-700";
    if (status === "Shipped") return "bg-black text-white";
    if (status === "Delivered") return "bg-green-100 text-green-700";
    if (status === "Cancelled") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-300">
          Admin Panel
        </p>

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
          🧾 Order Management
        </h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-x-auto border border-gray-200 dark:border-gray-700">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">Order</th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">User ID</th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">Total</th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">Current Status</th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">Update Status</th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-4 font-bold text-gray-900 dark:text-white">
                  #{order.id}
                </td>

                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {order.userId}
                </td>

                <td className="p-4 font-bold text-gray-900 dark:text-white">
                  ₹{order.totalAmount}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${statusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {new Date(order.createdDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="p-8 text-center text-gray-500 dark:text-gray-300">
            No orders found.
          </p>
        )}
      </div>
    </div>
  );
}

export default AdminOrders;