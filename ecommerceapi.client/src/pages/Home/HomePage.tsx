import { useEffect, useState } from "react";
import { getCategories } from "../../api/adminApi";
import { getProducts } from "../../api/productApi";
import { Link,Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function HomePage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  useEffect(() => {
    loadCategories();
    loadFeaturedProducts();
  }, []);

  async function loadCategories() {
  const result: any = await getCategories();
  setCategories(result.data || result);
}

async function loadFeaturedProducts() {
  const result = await getProducts();
  setFeaturedProducts(result.slice(0, 4));
}
const { isAdmin } = useAuth();

if (isAdmin) {
  return <Navigate to="/admin" replace />;
}

  return (
    <div>
      

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
          Shop by Category
        </h1>

        {categories.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-300">
            No categories found.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
              >
                <img
                  src={category.imageUrl || "https://via.placeholder.com/400"}
                  alt={category.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
                />

                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.name}
                  </h2>

                  <p className="text-gray-500 dark:text-gray-300 mt-2">
                    Explore {category.name.toLowerCase()} products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-20">
  <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
    Featured Products
  </h1>

  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {featuredProducts.map((product) => (
      <Link
        key={product.id}
        to={`/products/${product.id}`}
        className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
      >
        <img
          src={product.imageUrl || "https://via.placeholder.com/300"}
          alt={product.name}
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {product.name}
          </h2>

          <p className="text-gray-500 dark:text-gray-300 mt-2 line-clamp-2">
            {product.description}
          </p>

          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
            ₹{product.price}
          </h3>
        </div>
      </Link>
    ))}
  </div>
</section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
          Why ShopEase?
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Fast Shopping
            </h2>
            <p className="text-gray-500 dark:text-gray-300 mt-3">
              Browse products and add items to cart easily.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Secure Login
            </h2>
            <p className="text-gray-500 dark:text-gray-300 mt-3">
              JWT based authentication with protected routes.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Admin Control
            </h2>
            <p className="text-gray-500 dark:text-gray-300 mt-3">
              Manage products, categories, users and orders.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;