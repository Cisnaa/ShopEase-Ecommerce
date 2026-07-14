import { useEffect, useState } from "react";
import { getProductById, getProducts } from "../../api/productApi";
import { addToCart } from "../../api/cartApi";
import { useToast } from "../../contexts/ToastContext";
import { motion } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";



function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);

  const { showToast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    loadProduct();
  }, [id]);

  async function loadProduct() {
  const productData = await getProductById(Number(id));
  setProduct(productData);

  const allProducts = await getProducts();

  const related = allProducts
    .filter(
      (p: any) =>
        p.categoryId === productData.categoryId &&
        p.id !== productData.id
    )
    .slice(0, 4);

  setRelatedProducts(related);
}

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

  if (!product) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        <div className="h-[500px] rounded-3xl bg-gray-200 dark:bg-gray-700 animate-pulse" />

        <div className="space-y-5">
          <div className="h-6 w-32 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />

          <div className="h-14 w-full rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />

          <div className="h-24 w-full rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />

          <div className="h-10 w-40 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />

          <div className="h-6 w-32 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />

          <div className="h-14 w-48 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
        </div>

      </div>
    </div>
  );
}

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid lg:grid-cols-2 gap-12 items-center"
      >
        <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl shadow-xl p-5">
          <img
            className="w-full h-[500px] object-cover rounded-3xl hover:scale-105 transition duration-500"
            src={product.imageUrl || "https://via.placeholder.com/500"}
            alt={product.name}
          />
        </div>

        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-black dark:hover:text-white transition"
              >
                ← Back to Products
          </Link>

          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mt-6">
            {product.name}
          </h1>

          <p className="text-gray-500 dark:text-gray-300 text-lg mt-5">
            {product.description}
          </p>

          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-6">
            ₹{product.price}
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mt-4">
            Available Stock: {product.stock}
          </p>

          <button
  onClick={() => handleAddToCart(product.id)}
  className="mt-8 bg-black text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800"
>
  Add To Cart
</button>
        </div>
      </motion.div>
      {relatedProducts.length > 0 && (
  <div className="mt-20">
    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">
      Related Products
    </h2>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {relatedProducts.map((item) => (
        <Link
          key={item.id}
          to={`/products/${item.id}`}
          className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
        >
          <img
            src={item.imageUrl || "https://via.placeholder.com/300"}
            alt={item.name}
            className="w-full h-48 object-cover"
          />

          <div className="p-4">
            <h3 className="font-bold text-gray-900 dark:text-white">
              {item.name}
            </h3>

            <p className="text-gray-500 dark:text-gray-300 mt-2">
              ₹{item.price}
            </p>
          </div>
        </Link>
      ))}
    </div>
  </div>
)}
    </div>
  );
}

export default ProductDetailsPage;