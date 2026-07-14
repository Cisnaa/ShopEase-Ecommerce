import { useEffect, useState } from "react";
import {
  getAdminProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../../api/adminApi";
import { uploadImage } from "../../api/uploadApi";
import SkeletonBox from "../../components/common/SkeletonBox";



function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const [categoryId, setCategoryId] = useState(1);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const [loading, setLoading] = useState(true);

  const inputClass =
    "px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent";

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
  try {
    setLoading(true);

    const data = await getAdminProducts();
    setProducts(data);
  } finally {
    setLoading(false);
  }
}

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      p.price <= maxPrice &&
      (filterCategory === "" || p.categoryId === Number(filterCategory))
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  function resetForm() {
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice(0);
    setStock(0);
    setImageUrl("");
    setCategoryId(1);
  }

  async function handleAddProduct() {
    const productData = {
      name,
      description,
      price,
      stock,
      imageUrl,
      categoryId,
    };

    if (editingId) {
      await updateProduct(editingId, productData);
    } else {
      await createProduct(productData);
    }

    await loadProducts();
    resetForm();
  }

  function handleEdit(product: any) {
    setEditingId(product.id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setStock(product.stock);
    setImageUrl(product.imageUrl);
    setCategoryId(product.categoryId);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    await deleteProduct(id);
    await loadProducts();
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);
      const uploadedUrl = await uploadImage(file);
      setImageUrl(uploadedUrl);
    } catch {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  function resetFilters() {
    setSearch("");
    setFilterCategory("");
    setMaxPrice(100000);
    setCurrentPage(1);
  }
  if (loading) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <SkeletonBox
            key={i}
            className="h-96 w-full"
          />
        ))}
      </div>
    </div>
  );
}

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        Product Management
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 mb-10">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
          {editingId ? "Edit Product" : "Add Product"}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            className={inputClass}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            className={inputClass}
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />

          <input
            className={inputClass}
            placeholder="Stock"
            type="number"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
          />

          <input
            className={inputClass}
            placeholder="Category Id"
            type="number"
            value={categoryId}
            onChange={(e) => setCategoryId(Number(e.target.value))}
          />

          <div className="flex flex-col items-center">
            <label className="cursor-pointer">
              <div className="w-48 h-48 rounded-3xl border-2 border-dashed border-gray-300 dark:border-gray-700 overflow-hidden flex items-center justify-center bg-gray-50 dark:bg-gray-900 hover:border-black dark:hover:border-white transition">
                {uploading ? (
                  <p className="text-lg font-semibold text-gray-500 dark:text-gray-300">
                    Uploading...
                  </p>
                ) : imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Product Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <p className="text-5xl">📷</p>
                    <p className="mt-2 text-gray-500 dark:text-gray-300">
                      Upload Product Image
                    </p>
                  </div>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {imageUrl && (
              <button
                type="button"
                onClick={() => setImageUrl("")}
                className="mt-3 text-sm text-red-500 hover:underline"
              >
                Remove Image
              </button>
            )}
          </div>
        </div>

        <button
          onClick={handleAddProduct}
          className="mt-5 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl hover:opacity-80"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>

        {editingId && (
          <button
            onClick={resetForm}
            className="mt-5 ml-3 bg-gray-500 text-white px-6 py-3 rounded-xl hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 mb-10">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Existing Products
        </h2>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          />

          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value);
              setCurrentPage(1);
            }}
            className={inputClass}
          >
            <option value="">All Categories</option>
            <option value="1">Electronics</option>
            <option value="2">Fashion</option>
            <option value="3">Home</option>
            <option value="4">Gaming</option>
            <option value="5">Accessories</option>
          </select>

          <select
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(Number(e.target.value));
              setCurrentPage(1);
            }}
            className={inputClass}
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
            onClick={resetFilters}
            className="bg-black dark:bg-white text-white dark:text-black rounded-2xl px-5 py-3 hover:opacity-80"
          >
            Reset Filters
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-8 text-center">
            <p className="text-gray-500 dark:text-gray-300">
              No matching products found.
            </p>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition"
                >
                  <img
                    src={p.imageUrl || "https://via.placeholder.com/300"}
                    alt={p.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {p.name}
                    </h3>

                    <p className="text-gray-500 dark:text-gray-300 mt-2 line-clamp-2">
                      {p.description}
                    </p>

                    <p className="text-2xl font-extrabold text-gray-900 dark:text-white mt-4">
                      ₹{p.price}
                    </p>

                    <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                      Stock: {p.stock}
                    </p>

                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => handleEdit(p)}
                        className="flex-1 bg-black dark:bg-white text-white dark:text-black py-3 rounded-xl hover:opacity-80"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(p.id)}
                        className="flex-1 border border-red-500 text-red-500 py-3 rounded-xl hover:bg-red-500 hover:text-white transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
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
    </div>
  );
}

export default AdminProducts;