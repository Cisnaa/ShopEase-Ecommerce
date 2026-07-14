import { useState } from "react";
import {
  login,
  register,
  forgotPassword,
  resetPassword,
} from "../../api/authApi";
import { useAuth } from "../../contexts/AuthContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function AuthPage() {
  const [mode, setMode] = useState<"login" | "register" | "forgot" | "reset">(
    "login"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [message, setMessage] = useState("");

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (mode === "login") {
        const result = await login(email, password);
        setMessage(result.message);

        if (result.success) {
  loginUser(result.data);

  if (result.data.role?.toLowerCase() === "admin") {
    navigate("/admin");
  } else {
    navigate("/");
  }
}
      }

      if (mode === "register") {
        const result = await register(name, email, password);
        setMessage(result.message);

        if (result.success) {
          loginUser(result.data);
          navigate("/");
        }
      }

      if (mode === "forgot") {
        const result = await forgotPassword(email);

        setResetToken(result.data);
        setMessage("Reset token generated. Copy it and enter new password.");

        setMode("reset");
      }

      if (mode === "reset") {
        const result = await resetPassword(email, resetToken, newPassword);

        setMessage(result.message);

        if (result.success) {
          setMode("login");
          setPassword("");
          setNewPassword("");
          setResetToken("");
        }
      }
    } catch {
      setMessage("Something went wrong");
    }
  }

  function getTitle() {
    if (mode === "login") return "Welcome Back";
    if (mode === "register") return "Create Account";
    if (mode === "forgot") return "Forgot Password";
    return "Reset Password";
  }

  function getSubtitle() {
    if (mode === "login") return "Login to continue shopping";
    if (mode === "register") return "Register to start shopping";
    if (mode === "forgot") return "Enter your email to get reset token";
    return "Enter token and new password";
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 bg-gray-100 dark:bg-black">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl shadow-xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {getTitle()}
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mt-2">
            {getSubtitle()}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <input
              className="w-full px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          {(mode === "login" ||
            mode === "register" ||
            mode === "forgot" ||
            mode === "reset") && (
            <input
              className="w-full px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}

          {(mode === "login" || mode === "register") && (
            <input
              className="w-full px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}

          {mode === "reset" && (
            <>
              <input
                className="w-full px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
                type="text"
                placeholder="Reset Token"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
              />

              <input
                className="w-full px-5 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-2xl font-bold hover:bg-gray-800 transition"
          >
            {mode === "login" && "Login"}
            {mode === "register" && "Register"}
            {mode === "forgot" && "Generate Reset Token"}
            {mode === "reset" && "Reset Password"}
          </button>
        </form>

        {message && (
          <p className="text-center text-sm text-gray-600 dark:text-gray-300 mt-4">
            {message}
          </p>
        )}

        {mode === "login" && (
          <>
            <button
              className="w-full mt-6 text-gray-900 dark:text-white font-semibold hover:underline"
              onClick={() => setMode("register")}
            >
              Create new account
            </button>

            <button
              className="w-full mt-3 text-gray-500 dark:text-gray-300 font-semibold hover:underline"
              onClick={() => setMode("forgot")}
            >
              Forgot Password?
            </button>
          </>
        )}

        {mode !== "login" && (
          <button
            className="w-full mt-6 text-gray-900 dark:text-white font-semibold hover:underline"
            onClick={() => setMode("login")}
          >
            Back to Login
          </button>
        )}
      </motion.div>
    </div>
  );
}

export default AuthPage;