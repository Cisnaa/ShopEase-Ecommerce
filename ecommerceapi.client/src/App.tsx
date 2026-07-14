import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home/HomePage";
import ProductsPage from "./pages/Products/ProductsPage";
import CartPage from "./pages/Cart/CartPage";
import AuthPage from "./pages/Auth/AuthPage";
import AdminDashboard from "./pages/Admin/AdminDashboard";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import Navbar from "./components/Navbar";
import OrdersPage from "./pages/Orders/OrdersPage";
import AdminProducts from "./pages/Admin/AdminProducts";
import AdminCategories from "./pages/Admin/AdminCategories";
import ProductDetailsPage from "./pages/ProductDetails/ProductDetailsPage";
import Footer from "./components/Footer";
import AdminOrders from "./pages/Admin/AdminOrders";
import CheckoutPage from "./pages/Checkout/CheckoutPage"
import AdminLayout from "./layouts/AdminLayout";;
import ProfilePage from "./pages/Profile/ProfilePage";
import CategoryNav from "./components/CategoryNav";
function App() {
  return (
  <BrowserRouter>
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-black text-gray-900 dark:text-white">
      <Navbar />
      <CategoryNav />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/products" element={<ProductsPage />} />

        <Route path="/auth" element={<AuthPage />} />

        <Route path="/products/:id" element={<ProductDetailsPage />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />

        <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminDashboard />
      </AdminLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/products"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminProducts />
      </AdminLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/categories"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminCategories />
      </AdminLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/orders"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminOrders />
      </AdminLayout>
    </AdminRoute>
  }
/>
        <Route
  path="/checkout"
  element={
    <ProtectedRoute>
      <CheckoutPage />
    </ProtectedRoute>
  }
        />
        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>


      </Routes>
      <Footer />
    </div>
  </BrowserRouter>
);

}

export default App;