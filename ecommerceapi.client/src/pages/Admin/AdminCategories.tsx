import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory,
} from "../../api/adminApi";
import { uploadImage } from "../../api/uploadApi";
import SkeletonBox from "../../components/common/SkeletonBox";

function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
  try {
    setLoading(true);

    const data = await getCategories();
    setCategories(data);
  } finally {
    setLoading(false);
  }
}
  async function handleAdd() {
    if (editingId) {
      await updateCategory(editingId, { name, imageUrl });
    } else {
      await createCategory({ name, imageUrl });
    }

    setEditingId(null);
    setName("");
    setImageUrl("");
    loadCategories();
  }

  function handleEdit(category: any) {
    setEditingId(category.id);
    setName(category.name);
    setImageUrl(category.imageUrl);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0];

  if (!file) return;

  setUploading(true);

  const uploadedUrl = await uploadImage(file);
  setImageUrl(uploadedUrl);

  setUploading(false);
}
  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    await deleteCategory(id);
    loadCategories();
  }

  function handleCancel() {
    setEditingId(null);
    setName("");
    setImageUrl("");
  }

  const inputClass =
    "px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white";
    if (loading) {
  return (
    <div className="space-y-4">
      {[...Array(6)].map((_, i) => (
        <SkeletonBox
          key={i}
          className="h-20 w-full"
        />
      ))}
    </div>
  );
}
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        Category Management
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-6 mb-8 grid gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {editingId ? "Edit Category" : "Add Category"}
        </h2>

        <input
          className={inputClass}
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        
        <label className="cursor-pointer">
  <div className="w-48 h-48 rounded-3xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-900 hover:border-black transition">
    {uploading ? (
      <p className="text-gray-500 dark:text-gray-300">Uploading...</p>
    ) : imageUrl ? (
      <img
        src={imageUrl}
        alt="Category Preview"
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="text-left">
        <p className="text-4xl">📷</p>
        <p className="text-gray-500 mt-2">Click to Upload</p>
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
        <div className="flex gap-3">
          <button
            onClick={handleAdd}
            className="bg-black dark:bg-white text-white dark:text-black py-3 px-6 rounded-2xl font-bold hover:opacity-80"
          >
            {editingId ? "Update Category" : "Add Category"}
          </button>

          {editingId && (
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white py-3 px-6 rounded-2xl font-bold hover:opacity-80"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">
                Image
              </th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">
                Name
              </th>
              <th className="p-4 text-left text-gray-700 dark:text-gray-200">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {categories.map((c) => (
              <tr
                key={c.id}
                className="border-t border-gray-200 dark:border-gray-700"
              >
                <td className="p-4">
                  <img
                    src={c.imageUrl || "https://via.placeholder.com/100"}
                    alt={c.name}
                    className="w-20 h-14 object-cover rounded-xl"
                  />
                </td>

                <td className="p-4 font-medium text-gray-900 dark:text-white">
                  {c.name}
                </td>

                <td className="p-4 flex gap-3">
                  <button
                    onClick={() => handleEdit(c)}
                    className="border border-gray-900 dark:border-white text-gray-900 dark:text-white px-4 py-2 rounded-xl hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(c.id)}
                    className="border border-red-500 text-red-500 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCategories;