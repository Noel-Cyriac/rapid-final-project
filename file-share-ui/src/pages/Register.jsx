import { useState } from "react";
import { register } from "../api/api";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState([]);
  const [isSuccess, setIsSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "dob") {
      const today = new Date();
      if (new Date(e.target.value) > today) {
        setErrors((prev) => ({
          ...prev,
          dob: "Date of birth cannot be in the future.",
        }));
      } else {
        setErrors((prev) => {
          const { dob, ...rest } = prev;
          return rest;
        });
      }
    }

    if (errors[e.target.name]) {
      setErrors((prev) => {
        const { [e.target.name]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const today = new Date();

    if (!form.firstName) newErrors.firstName = "First name is required.";
    if (!form.lastName) newErrors.lastName = "Last name is required.";

    if (!form.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!form.dob) newErrors.dob = "Date of birth is required.";
    else if (new Date(form.dob) > today)
      newErrors.dob = "Date of birth cannot be in the future.";

    if (!form.password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(form.password)) {
      newErrors.password =
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character, and contain no spaces.";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required.";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getPasswordStrength = () => {
    if (!form.password) return "";
    let strength = 0;
    if (form.password.length >= 8) strength++;
    if (/[A-Z]/.test(form.password)) strength++;
    if (/[a-z]/.test(form.password)) strength++;
    if (/\d/.test(form.password)) strength++;
    if (/[^A-Za-z0-9\s]/.test(form.password)) strength++;

    if (strength <= 2) return "Weak";
    if (strength === 3 || strength === 4) return "Medium";
    if (strength === 5) return "Strong";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage([]);
    setIsSuccess(null);

    if (!validate()) return;

    setLoading(true);

    try {
      await register(form);

      setIsSuccess(true);
      setMessage(["Registration successful!", "Redirecting to login..."]);

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      setIsSuccess(false);

      if (err.response && err.response.data?.errors) {
        setErrors(err.response.data.errors);
        setMessage([err.response.data.message || "Registration failed."]);
      } else {
        setMessage(["Registration failed. Try again."]);
      }

      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow w-96 mb-4"
        autoComplete="off"
      >
        <h2 className="text-2xl mb-6 font-semibold text-center">Register</h2>

        <input
          name="firstName"
          placeholder="First Name"
          className="border p-2 w-full mb-1 rounded"
          autoComplete="off"
          onChange={handleChange}
        />
        {errors.firstName && (
          <p className="text-red-500 text-sm mb-2">{errors.firstName}</p>
        )}

        <input
          name="lastName"
          placeholder="Last Name"
          className="border p-2 w-full mb-1 rounded"
          autoComplete="off"
          onChange={handleChange}
        />
        {errors.lastName && (
          <p className="text-red-500 text-sm mb-2">{errors.lastName}</p>
        )}

        <input
          name="email"
          type="text"
          placeholder="Email"
          className="border p-2 w-full mb-1 rounded"
          autoComplete="one-time-code"
          onChange={handleChange}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">{errors.email}</p>
        )}

        <input
          name="dob"
          type="date"
          value={form.dob}
          className={`border p-2 w-full mb-1 rounded ${
            !form.dob
              ? "text-gray-400"
              : new Date(form.dob) > new Date()
              ? "text-red-600"
              : "text-black"
          }`}
          onChange={handleChange}
        />
        {errors.dob && (
          <p className="text-red-500 text-sm mb-2">{errors.dob}</p>
        )}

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

        <p className="text-xs mb-1 text-gray-600">
          Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char, no spaces
        </p>

        {form.password && (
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

        {errors.password && (
          <p className="text-red-500 text-sm mb-2">{errors.password}</p>
        )}

        <div className="relative mb-4">
          <input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="border p-2 w-full rounded"
            autoComplete="new-password"
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-2 text-black"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mb-2">{errors.confirmPassword}</p>
        )}

        {message.length > 0 && (
          <div
            className={`text-sm mb-3 text-center ${
              isSuccess ? "text-green-600" : "text-red-500"
            }`}
          >
            {message.map((msg, idx) => (
              <div key={idx}>{msg}</div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition flex items-center justify-center disabled:opacity-70"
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
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
          {loading
            ? isSuccess
              ? "Redirecting..."
              : "Registering..."
            : "Register"}
        </button>
      </form>

      <button
        onClick={() => (window.location.href = "http://localhost:5173/")}
        className="bg-gray-300 text-black w-96 py-2 rounded hover:bg-gray-400 transition"
      >
        Go Back to Main Page
      </button>
    </div>
  );
}
