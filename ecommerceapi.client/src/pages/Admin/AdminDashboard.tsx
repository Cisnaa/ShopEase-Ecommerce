import { useEffect, useState } from "react";
import { getDashboardStats, getUsers } from "../../api/adminApi";
import { useToast } from "../../contexts/ToastContext";
import { motion } from "framer-motion";
import SkeletonBox from "../../components/common/SkeletonBox";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  createdDate: string;
}

function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    loadAdminData();
  }, []);

  async function loadAdminData() {
    try {
      const statsData = await getDashboardStats();
      const usersData = await getUsers();

      setStats(statsData);
      setUsers(usersData);
    } catch {
      showToast("Failed to load admin data");
    }
  }

  if (!stats) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <SkeletonBox key={i} className="h-40 w-full" />
        ))}
      </div>
    </div>
  );
}


  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        Admin Dashboard
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <motion.div
        whileHover={{ y: -5 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-8 text-center"
>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {stats.totalUsers}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 mt-2 font-bold">👥 Users</p>
        </motion.div>

        <motion.div
  whileHover={{ y: -5 }}
  className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-8 text-center"
>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {stats.totalProducts}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 mt-2 font-bold">📦 Products</p>
        </motion.div>

        <motion.div
  whileHover={{ y: -5 }}
  className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-8 text-center"
>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {stats.totalCategories}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 mt-2 font-bold">🗂 Categories</p>
        </motion.div>

        <motion.div
  whileHover={{ y: -5 }}
  className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-8 text-center"
>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {stats.totalOrders}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 mt-2 font-bold">🧾 Orders</p>
        </motion.div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-6 overflow-x-auto border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            👥 Users
          </h2>
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="text-left p-4 text-gray-700 dark:text-gray-200">
                Name
              </th>
              <th className="text-left p-4 text-gray-700 dark:text-gray-200">
                Email
              </th>
              <th className="text-left p-4 text-gray-700 dark:text-gray-200">
                Role
              </th>
              <th className="text-left p-4 text-gray-700 dark:text-gray-200">
                Joined
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-4 font-semibold text-gray-900 dark:text-white">
                  {user.name}
                </td>

                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {user.email}
                </td>

                <td className="p-4">
                  <span className="px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-semibold border border-[#D4AF37]/30">
                    {user.role}
                  </span>
                </td>
                <td className="p-4 text-gray-900 dark:text-white">
                  {new Date(user.createdDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-300 py-8">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;