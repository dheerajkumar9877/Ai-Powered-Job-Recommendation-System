
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Forget() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");

  const [showCode, setShowCode] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showRepassword, setShowRepassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Send OTP
  async function handelSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to send verification code");
        return;
      }

      setMessage(
        data.message || "Verification code sent to your email"
      );

      setShowCode(true);

    } catch (error) {
      console.log("Forgot Password Error:", error);
      setError("Unable to connect to server");

    } finally {
      setLoading(false);
    }
  }

  // Verify OTP
  async function handelVerify(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!/^\d{6}$/.test(code)) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/verify-code",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            code: code,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid verification code");
        return;
      }

      setCode("");
      setShowCode(false);
      setShowPasswordForm(true);

      setMessage("Verification successful");

    } catch (error) {
      console.log("Verify Code Error:", error);
      setError("Unable to connect to server");

    } finally {
      setLoading(false);
    }
  }

  // Change Password
  async function handelChangePassword(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!password || !repassword) {
      setError("Please enter both passwords");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    if (password !== repassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Password reset failed");
        return;
      }

      setMessage(
        data.message || "Password changed successfully"
      );

      setPassword("");
      setRepassword("");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.log("Reset Password Error:", error);
      setError("Unable to connect to server");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

        {/* Logo */}
        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto mb-4 bg-[#312E81] rounded-2xl flex items-center justify-center shadow-lg">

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

          <h1 className="text-3xl font-bold text-center text-[#312E81] mb-2">
            {showPasswordForm
              ? "Create New Password"
              : showCode
              ? "Verify Your Email"
              : "Forgot Password"}
          </h1>

          <p className="text-center text-gray-500 text-sm">
            {showPasswordForm
              ? "Create a strong password for your account"
              : showCode
              ? "Enter the verification code sent to your email"
              : "Enter your registered email to reset your password"}
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 px-4 py-3 rounded-xl text-sm text-center border bg-red-50 border-red-200 text-red-600">
            {error}
          </div>
        )}

        {/* Success Message */}
        {message && (
          <div className="mb-5 px-4 py-3 rounded-xl text-sm text-center border bg-green-50 border-green-200 text-green-700">
            {message}
          </div>
        )}

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">

          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
              !showCode && !showPasswordForm
                ? "bg-[#312E81] text-white"
                : "bg-green-500 text-white"
            }`}
          >
            1
          </div>

          <div
            className={`w-16 h-1 ${
              showCode || showPasswordForm
                ? "bg-green-500"
                : "bg-gray-200"
            }`}
          />

          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
              showCode
                ? "bg-[#312E81] text-white"
                : showPasswordForm
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            2
          </div>

          <div
            className={`w-16 h-1 ${
              showPasswordForm
                ? "bg-green-500"
                : "bg-gray-200"
            }`}
          />

          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
              showPasswordForm
                ? "bg-[#312E81] text-white"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            3
          </div>

        </div>

        {/* STEP 1: Email */}
        {!showCode && !showPasswordForm && (

          <form
            onSubmit={handelSubmit}
            className="space-y-5"
          >

            <div>

              <label className="block text-sm font-semibold text-[#312E81] mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                placeholder="Enter your registered email"
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
              />

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-900/20 disabled:bg-gray-400"
            >
              {loading ? "Sending..." : "Send Verification Code"}
            </button>

          </form>

        )}

        {/* STEP 2: OTP */}
        {showCode && (

          <form
            onSubmit={handelVerify}
            className="space-y-5"
          >

            <div className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-xl p-4 text-center">

              <p className="text-sm text-gray-600">
                Verification code sent to
              </p>

              <p className="font-semibold text-[#6D5CA8] mt-1 break-all">
                {email}
              </p>

            </div>

            <div>

              <label className="block text-sm font-semibold text-[#312E81] mb-2">
                Verification Code
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={code}
                placeholder="Enter 6-digit code"
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setError("");
                }}
                maxLength={6}
                required
                className="w-full rounded-xl border border-[#DDD6FE] bg-white px-4 py-3 text-center tracking-widest font-semibold outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
              />

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3 rounded-xl transition disabled:bg-gray-400"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>

          </form>

        )}

        {/* STEP 3: New Password */}
        {showPasswordForm && (

          <form
            onSubmit={handelChangePassword}
            className="space-y-5"
          >

            {/* New Password */}
            <div>

              <label className="block text-sm font-semibold text-[#312E81] mb-2">
                New Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder="Enter new password"
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 outline-none focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D5CA8] hover:text-[#312E81]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Confirm Password */}
            <div>

              <label className="block text-sm font-semibold text-[#312E81] mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type={showRepassword ? "text" : "password"}
                  value={repassword}
                  placeholder="Confirm new password"
                  onChange={(e) => {
                    setRepassword(e.target.value);
                    setError("");
                  }}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-16 outline-none focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
                />

                <button
                  type="button"
                  onClick={() => setShowRepassword(!showRepassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D5CA8] hover:text-[#312E81]"
                >
                  {showRepassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-indigo-900/20 disabled:bg-gray-400"
            >
              {loading ? "Changing Password..." : "Change Password"}
            </button>

          </form>

        )}

        {/* Login */}
        <p className="text-center text-gray-600 mt-8 pt-5 border-t border-gray-100 text-sm">

          Remember your password?{" "}

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-[#6D5CA8] font-bold hover:text-[#312E81] hover:underline"
          >
            Log In
          </button>

        </p>

        {/* Footer */}
        <div className="mt-6 text-center">

          <p className="text-xs text-gray-400">
            AI Powered Job Recommendation System
          </p>

        </div>

      </div>

    </div>
  );
}

export default Forget;
