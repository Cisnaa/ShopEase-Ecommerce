import { useAuth } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";

function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        👤 My Profile
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
        <div className="w-24 h-24 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center text-5xl mb-6">
          👤
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-300">Name</p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {user.name}
            </h2>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-300">Email</p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {user.email}
            </h2>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-300">Role</p>
            <span className="inline-block mt-1 px-4 py-2 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold">
              {user.role}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            to="/orders"
            className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-bold text-center hover:opacity-80"
          >
            View My Orders
          </Link>

          <Link
            to="/products"
            className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-2xl font-bold text-center hover:opacity-80"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;