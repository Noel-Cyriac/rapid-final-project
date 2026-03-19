import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/api";
import { Eye, EyeOff } from "lucide-react";
import { Helmet } from "react-helmet-async"; // ✅ Import Helmet

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors((prev) => {
        const { [e.target.name]: _, ...rest } = prev;
        return rest;
      });
    }

    if (message) setMessage("");
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(form.email))
      newErrors.email = "Invalid email format.";

    if (!form.password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await login(form);
      localStorage.setItem("token", res.data.accessToken);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);

      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
        setMessage(
          err.response.data.errors.general || err.response.data.message || "Login failed."
        );
      } else {
        setMessage(err.response?.data?.message || "Login failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      
      {/* ✅ Helmet to set page title */}
      <Helmet>
        <title>Login - FileShare App</title>
      </Helmet>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow w-96 mb-4"
        autoComplete="off"
      >
        <h2 className="text-2xl mb-6 font-semibold text-center">Login</h2>

        {/* Email */}
        <input
          name="email"
          type="text"
          placeholder="Email"
          className="border p-2 w-full mb-1 rounded"
          autoComplete="off"
          onChange={handleChange}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">{errors.email}</p>
        )}

        {/* Password */}
        <div className="relative mb-1">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border p-2 w-full rounded"
            autoComplete="new-password"
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-2 text-black"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm mb-2">{errors.password}</p>
        )}

        {/* Forgot Password Link */}
        <div className="text-right mb-3">
          <Link
            to="/forgot-password"
            className="text-blue-500 hover:underline text-sm"
          >
            Forgot Password ?
          </Link>
        </div>

        {/* General login failure message */}
        {message && (
          <div className="text-sm mb-3 text-center text-red-500">{message}</div>
        )}

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition flex items-center justify-center disabled:opacity-70"
          disabled={loading}
        >
          {loading && (
            <svg
              className="animate-spin h-5 w-5 mr-2 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Go Back Button */}
      <button
        onClick={() => (window.location.href = "http://localhost:5173/")}
        className="bg-gray-300 text-black w-96 py-2 rounded hover:bg-gray-400 transition"
      >
        Go Back to Main Page
      </button>
    </div>
  );
}
