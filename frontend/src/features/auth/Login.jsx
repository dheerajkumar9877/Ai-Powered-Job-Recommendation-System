
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handelEmail(e) {
    setEmail(e.target.value);
  }

  function handelPassword(e) {
    setPassword(e.target.value);
  }

  async function handelSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        if (!data.user) {
          setError("User information not received");
          return;
        }

        if (!data.user.id) {
          setError("Max Login Attempt... Try after 24 hours");
          return;
        }

        localStorage.setItem("userId", String(data.user.id));
        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/dashboard");
      } else {
        setError(data.message || "Invalid email or password");
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

        {/* Logo / Icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-2xl bg-[#312E81] flex items-center justify-center shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C4B5FD"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="9" width="18" height="12" rx="2" />
              <path d="M2 9 12 3l10 6M7 13h10M12 13v8" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-[#312E81] mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 text-sm mb-8">
          Login to your bank account
        </p>

        {/* Error */}
        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handelSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#312E81] mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              name="email"
              onChange={handelEmail}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#312E81] mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                name="password"
                placeholder="Enter your password"
                onChange={handelPassword}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-14 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D5CA8] hover:text-[#312E81]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 4 10 7-0.5 1.5-1.5 2.8-2.8 3.8M6.2 6.2C4.2 7.4 2.6 9.2 2 12c1 3 5 7 10 7 1 0 2-.2 3-.5" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="/forget"
              className="text-sm font-medium text-[#6D5CA8] hover:text-[#312E81] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-indigo-900/20 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register */}
          <p className="text-center text-gray-600 text-sm pt-3">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#6D5CA8] font-bold hover:text-[#312E81] hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </form>

        {/* Footer */}
        <div className="mt-8 pt-5 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            AI Powered Job Recommendation System
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
