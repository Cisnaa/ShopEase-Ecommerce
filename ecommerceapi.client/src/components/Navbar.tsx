import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getCart } from "../api/cartApi";

function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
}

function Navbar() {
  const { user, logoutUser, isAdmin } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  async function loadCartCount() {
    if (!user || isAdmin) {
      setCartCount(0);
      return;
    }

    try {
      const cart = await getCart();
      const totalItems = cart.reduce(
        (total: number, item: any) => total + item.quantity,
        0
      );
      setCartCount(totalItems);
    } catch {
      setCartCount(0);
    }
  }

  useEffect(() => {
    loadCartCount();
    window.addEventListener("cartUpdated", loadCartCount);

    return () => {
      window.removeEventListener("cartUpdated", loadCartCount);
    };
  }, [user, isAdmin]);

  function handleLogout() {
    setMenuOpen(false);
    logoutUser();
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
        <div className="flex items-center gap-4">
          {user && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-3xl text-gray-900 dark:text-white hover:scale-110 transition"
            >
              ☰
            </button>
          )}

          <Link
            to={isAdmin ? "/admin" : "/"}
            className="text-3xl font-bold text-gray-900 dark:text-white"
            onClick={() => setMenuOpen(false)}
          >
            ShopEase
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {!user && (
            <Link
              to="/auth"
              className="bg-black dark:bg-white text-white dark:text-black px-5 py-2 rounded-xl hover:opacity-80"
            >
              Login
            </Link>
          )}

          {!isAdmin && (
            <Link
              to="/cart"
              className="relative"
              onClick={() => setMenuOpen(false)}
            >
              <span className="text-2xl">🛒</span>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          <button
            onClick={toggleDarkMode}
            className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-xl hover:opacity-80"
          >
            🌙
          </button>
        </div>

        {user && menuOpen && (
  <>
    <div
      onClick={() => setMenuOpen(false)}
      className="fixed inset-0 bg-black/40 z-40"
    />

    <div className="fixed top-0 left-0 h-screen w-80 bg-white dark:bg-gray-900 shadow-2xl border-r border-gray-200 dark:border-gray-700 p-6 z-50 animate-slideLeft flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
            {isAdmin ? "Admin Panel" : "My Account"}
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
            {user.email}
          </p>
        </div>

        <button
          onClick={() => setMenuOpen(false)}
          className="text-3xl text-gray-900 dark:text-white"
        >
          ×
        </button>
      </div>

      <nav className="space-y-3">
        {!isAdmin && (
          <>
          <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              👤 Profile
            </Link>
            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              🛍 Products
            </Link>

            <Link
              to="/orders"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              📦 Orders
            </Link>
          </>
        )}

        {isAdmin && (
          <>
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              📊 Dashboard
            </Link>

            <Link
              to="/admin/products"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              📦 Manage Products
            </Link>

            <Link
              to="/admin/categories"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              🗂 Manage Categories
            </Link>

            <Link
              to="/admin/orders"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 rounded-2xl font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              🧾 Manage Orders
            </Link>
          </>
        )}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full bg-black dark:bg-white text-white dark:text-black px-5 py-3 rounded-2xl font-bold hover:opacity-80"
        >
          Logout
        </button>
      </div>
    </div>
  </>
)}
      </div>
    </nav>
  );
}

export default Navbar;