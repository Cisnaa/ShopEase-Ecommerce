import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { logoutUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const openSidebar = () => setSidebarOpen(true);

    window.addEventListener("toggleAdminSidebar", openSidebar);

    return () => {
      window.removeEventListener("toggleAdminSidebar", openSidebar);
    };
  }, []);

  const linkClass = (path: string) =>
    `block px-5 py-3 rounded-2xl font-semibold transition ${
      location.pathname === path
        ? "bg-black text-white dark:bg-white dark:text-black"
        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;

  function closeSidebar() {
    setSidebarOpen(false);
  }

  function handleLogout() {
    closeSidebar();
    logoutUser();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              onClick={closeSidebar}
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.aside
              className="fixed top-0 left-0 z-50 h-full w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-6"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                  ShopEase Admin
                </h2>

                <button
                  onClick={closeSidebar}
                  className="text-2xl text-gray-900 dark:text-white"
                >
                  ×
                </button>
              </div>

              <nav className="space-y-3">
                <Link
                  to="/admin"
                  onClick={closeSidebar}
                  className={linkClass("/admin")}
                >
                  Dashboard
                </Link>

                <Link
                  to="/admin/products"
                  onClick={closeSidebar}
                  className={linkClass("/admin/products")}
                >
                  Manage Products
                </Link>

                <Link
                  to="/admin/categories"
                  onClick={closeSidebar}
                  className={linkClass("/admin/categories")}
                >
                  Manage Categories
                </Link>

                <Link
                  to="/admin/orders"
                  onClick={closeSidebar}
                  className={linkClass("/admin/orders")}
                >
                  Manage Orders
                </Link>
              </nav>

              <div className="mt-10 pt-5 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={handleLogout}
                  className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-xl font-semibold hover:opacity-80"
                >
                  Logout
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="min-h-screen">{children}</main>
    </div>
  );
}

export default AdminLayout;