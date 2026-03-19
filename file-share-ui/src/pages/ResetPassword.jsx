import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { Helmet } from "react-helmet-async"; // ✅ import Helmet

export default function ResetPassword() {
  const navigate = useNavigate();
  const { token } = useParams();

  const [form, setForm] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!token) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500 text-lg">Invalid or missing reset token.</p>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (message) setMessage("");
  };

  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

  const getPasswordStrength = () => {
    if (!form.newPassword) return "";
    let strength = 0;
    if (form.newPassword.length >= 8) strength++;
    if (/[A-Z]/.test(form.newPassword)) strength++;
    if (/\d/.test(form.newPassword)) strength++;
    if (/[@$!%*?&]/.test(form.newPassword)) strength++;
    if (strength <= 1) return "Weak";
    if (strength === 2 || strength === 3) return "Medium";
    if (strength >= 4) return "Strong";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.newPassword || !form.confirmPassword) {
      setMessage("Both fields are required.");
      return;
    }

    if (!passwordRegex.test(form.newPassword)) {
      setMessage("Invalid password.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:8080/api/auth/reset-password", {
        newPassword: form.newPassword,
        confirmPassword: form.confirmPassword,
        token,
      });

      setMessage("Password reset successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error(err);
      const backendMessage = err.response?.data?.message || "Password reset failed.";
      setMessage(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

      {/* ✅ Tab Title */}
      <Helmet>
        <title>Reset Password - FileShare App</title>
      </Helmet>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow w-96 mb-4"
        autoComplete="off"
      >
        <h2 className="text-2xl mb-6 font-semibold text-center">Reset Password</h2>

        {/* New Password */}
        <div className="relative mb-1">
          <input
            name="newPassword"
            type={showNew ? "text" : "password"}
            placeholder="New Password"
            className="border p-2 w-full rounded"
            autoComplete="new-password"
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-2 text-black"
            onClick={() => setShowNew(!showNew)}
          >
            {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <p className="text-xs mb-1 text-gray-600">
           Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char, no spaces
        </p>

        {form.newPassword && (
          <div className="text-xs mb-2">
            Password strength:{" "}
            <span
              className={
                getPasswordStrength() === "Weak"
                  ? "text-red-500"
                  : getPasswordStrength() === "Medium"
                  ? "text-yellow-500"
                  : "text-green-600"
              }
            >
              {getPasswordStrength()}
            </span>
          </div>
        )}

        {/* Confirm Password */}
        <div className="relative mb-4">
          <input
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            className="border p-2 w-full rounded"
            autoComplete="new-password"
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-2 text-black"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`text-sm mb-3 text-center ${
              message.includes("successful") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message.includes("successful") ? (
              <>
                Password reset successful! <br />
                Redirecting to login...
              </>
            ) : (
              message
            )}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition flex items-center justify-center disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>

      {/* Back Button */}
      <button
        onClick={() => navigate("/login")}
        className="bg-gray-300 text-black w-96 py-2 rounded hover:bg-gray-400 transition"
      >
        Back to Login
      </button>
    </div>
  );
}
