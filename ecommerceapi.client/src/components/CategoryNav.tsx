import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../api/adminApi";

interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

function CategoryNav() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const result: any = await getCategories();
      setCategories(result.data || result);
    } catch (error) {
      console.error("Failed to load categories", error);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex gap-10 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.id}`}
            className="relative whitespace-nowrap text-sm md:text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-[#D4AF37] transition group"
          >
            {category.name}

            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategoryNav;