import { useState } from "react";
import { Link } from "react-router-dom";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">

        {/* Toggle */}
        <div className="flex mb-6 bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 rounded-full font-medium transition ${
              isLogin ? "bg-white shadow" : ""
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 rounded-full font-medium transition ${
              !isLogin ? "bg-white shadow" : ""
            }`}
          >
            Register
          </button>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        {/* Form */}
        <form className="space-y-4">

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Confirm password (register only) */}
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Switch text */}
        <p className="text-sm text-center mt-6 text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 ml-2 hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>

        {/* Back to landing */}
        <Link
          to="/"
          className="block text-center text-sm text-gray-400 mt-6 hover:underline"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default AuthPage;
