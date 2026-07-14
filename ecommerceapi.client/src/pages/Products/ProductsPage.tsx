import { useEffect, useState } from "react";
import { getProducts } from "../../api/productApi";
import type { Product } from "../../types/product";
import { addToCart } from "../../api/cartApi";
import { useToast } from "../../contexts/ToastContext";
import { motion } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getCategories } from "../../api/adminApi";


function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [categories, setCategories] = useState<any[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
const { user } = useAuth();

  const { showToast } = useToast();
  

  async function handleAddToCart(productId: number) {
  if (!user) {
    navigate("/auth");
    return;
  }

  try {
    const result = await addToCart(productId);

    showToast(result.message);

    window.dispatchEvent(new Event("cartUpdated"));
  } catch {
    showToast("Failed to add item");
  }
}
async function loadCategories() {
  const data = await getCategories();
  setCategories(data);
}
  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch {
      console.log("Failed to load products");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
  const categoryFromUrl = searchParams.get("category");

  if (categoryFromUrl) {
    setCategory(categoryFromUrl);
  }
}, [searchParams]);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      product.price <= maxPrice &&
      (category === "" || product.categoryId === Number(category))
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  if (loading) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-96 rounded-3xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          Products
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2 mb-6">
          Explore our latest premium collections.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            className="px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <select
  className="px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
  value={category}
  onChange={(e) => {
    setCategory(e.target.value);
    setCurrentPage(1);
  }}
>
  <option value="">All Categories</option>

  {categories.map((cat) => (
    <option key={cat.id} value={cat.id}>
      {cat.name}
    </option>
  ))}
</select>
          

          <select
  value={maxPrice}
  onChange={(e) => {
    setMaxPrice(Number(e.target.value));
    setCurrentPage(1);
  }}
  className="px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
>

  <option value="100000">All Prices</option>
  <option value="1000">Below ₹1,000</option>
  <option value="5000">Below ₹5,000</option>
  <option value="10000">Below ₹10,000</option>
  <option value="25000">Below ₹25,000</option>
  <option value="50000">Below ₹50,000</option>
</select>
<button
  type="button"
  onClick={() => {
    setSearch("");
    setCategory("");
    setMaxPrice(100000);
  }}
  className="bg-black dark:bg-white text-white dark:text-black rounded-2xl px-5 py-3 hover:opacity-80"
>
  Reset Filters
</button>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-300">No products found.</p>
      ) : filteredProducts.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-300">
          No matching products found.
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {paginatedProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <Link to={`/products/${product.id}`}>
                  <img
                    className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                    src={product.imageUrl || "https://via.placeholder.com/300"}
                    alt={product.name}
                  />
                </Link>

                <div className="p-5">
                  <Link to={`/products/${product.id}`}>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white hover:text-gray-500">
                      {product.name}
                    </h2>
                  </Link>

                  <p className="text-gray-500 dark:text-gray-300 mt-2 line-clamp-2">
                    {product.description}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
                    ₹{product.price}
                  </h3>

                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className="w-full mt-5 bg-black dark:bg-white text-white dark:text-black py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
                >
                  ←
                </button>

                {[...Array(totalPages)].map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentPage(index + 1)}
        className={`w-12 h-12 rounded-full transition ${
          currentPage === index + 1
            ? "bg-black dark:bg-white text-white dark:text-black"
            : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:scale-110"
        }`}
      >
        {index + 1}
      </button>
    ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-4 py-2 rounded-xl bg-black dark:bg-white text-white dark:text-black disabled:opacity-50"
                >
                  →
                </button>
              </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProductsPage;