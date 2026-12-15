
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [code, setCode] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const navigate = useNavigate();

  function handelName(e) {
    setName(e.target.value);
    setStatusMessage(null);
  }

  function handelEmail(e) {
    setEmail(e.target.value);
    setStatusMessage(null);
  }

  function handelPassword(e) {
    setPassword(e.target.value);
    setStatusMessage(null);
  }

  function handelRole(e) {
    setRole(e.target.value);
    setStatusMessage(null);
  }

  function handelCode(e) {
    setCode(e.target.value);
    setStatusMessage(null);
  }

  // Send OTP
  async function sendOtp() {
    setStatusMessage(null);

    if (!name || !email || !password || !role) {
      setStatusMessage({
        type: "error",
        text: "Please fill all fields"
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          role: role
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStatusMessage({
          type: "success",
          text: data.message || "Verification code sent to your email"
        });

        setOtpSent(true);
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Registration failed"
        });
      }

    } catch (error) {
      console.log("Send OTP Error:", error);

      setStatusMessage({
        type: "error",
        text: "Unable to connect to server"
      });

    } finally {
      setLoading(false);
    }
  }

  // Verify OTP
  async function verifyCode() {
    setStatusMessage(null);

    if (!code) {
      setStatusMessage({
        type: "error",
        text: "Please enter verification code"
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/verify-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email,
            code: code
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setStatusMessage({
          type: "success",
          text: data.message || "Email verified successfully"
        });

        setIsVerified(true);

        setTimeout(() => {
          navigate("/login");
        }, 1000);

      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Verification failed"
        });
      }

    } catch (error) {
      console.log("Verify OTP Error:", error);

      setStatusMessage({
        type: "error",
        text: "Unable to connect to server"
      });

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

        {/* Logo */}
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
          Create Account
        </h1>

        <p className="text-center text-gray-500 text-sm mb-8">
          Register to get started with AI Job Recommendation
        </p>

        {/* Status Message */}
        {statusMessage && !isVerified && (
          <div
            className={`mb-5 px-4 py-3 rounded-xl text-sm text-center border ${
              statusMessage.type === "success"
                ? "bg-green-50 border-green-200 text-green-700"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-[#312E81] mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={name}
              onChange={handelName}
              disabled={otpSent}
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30 disabled:bg-gray-100"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#312E81] mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={handelEmail}
              disabled={otpSent}
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30 disabled:bg-gray-100"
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
                name="password"
                placeholder="Create a password"
                value={password}
                onChange={handelPassword}
                disabled={otpSent}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-14 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30 disabled:bg-gray-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={otpSent}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6D5CA8] hover:text-[#312E81]"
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

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-semibold text-[#312E81] mb-2">
              Register As
            </label>

            <select
              name="role"
              value={role}
              onChange={handelRole}
              disabled={otpSent}
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:bg-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30 disabled:bg-gray-100"
            >
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
            </select>

            <p className="text-xs text-gray-400 mt-2">
              Select the account type you want to create.
            </p>
          </div>

          {/* Send OTP */}
          {!otpSent && (
            <button
              type="button"
              onClick={sendOtp}
              disabled={loading}
              className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-indigo-900/20 disabled:bg-gray-400"
            >
              {loading ? "Sending OTP..." : "Send Verification Code"}
            </button>
          )}

          {/* OTP Verification */}
          {otpSent && !isVerified && (
            <div className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-2xl p-5 space-y-4">

              <div className="text-center">
                <div className="w-12 h-12 bg-[#EDE9FE] rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>

                <h2 className="text-lg font-bold text-[#312E81]">
                  Verify Your Email
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Verification code sent to
                </p>

                <p className="font-semibold text-[#6D5CA8] text-sm">
                  {email}
                </p>
              </div>

              <input
                type="text"
                name="code"
                placeholder="Enter 6-digit code"
                value={code}
                onChange={handelCode}
                maxLength={6}
                className="w-full rounded-xl border border-[#DDD6FE] bg-white px-4 py-3 text-center tracking-widest font-semibold outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/30"
              />

              <button
                type="button"
                onClick={verifyCode}
                disabled={loading}
                className="w-full bg-[#312E81] hover:bg-[#4338CA] text-white font-semibold py-3 rounded-xl transition duration-300 disabled:bg-gray-400"
              >
                {loading ? "Verifying..." : "Verify Email"}
              </button>

            </div>
          )}

          {/* Verified */}
          {isVerified && (
            <div className="text-center bg-green-50 border border-green-200 rounded-xl p-5">
              <p className="text-green-600 font-semibold">
                ✓ Email verified successfully
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Account created successfully
              </p>
            </div>
          )}

        </div>

        {/* Login */}
        <p className="text-center text-gray-600 mt-8 pt-5 border-t border-gray-100 text-sm">
          Already have an account?{" "}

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

export default Register;
