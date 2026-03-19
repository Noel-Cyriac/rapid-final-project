import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Helmet } from "react-helmet-async"; // ✅ import Helmet

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success"); // "success" or "error"
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post("http://localhost:8080/api/auth/forgot-password", { email });
      setMessageType("success");
      setMessage(
        <>
          If an account with that email exists, <br />
          a reset link has been sent.
        </>
      );
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setMessage(
        <>
          Failed to send reset link. <br />
          Try again.
        </>
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

      {/* ✅ Set tab title */}
      <Helmet>
        <title>Forgot Password - FileShare App</title>
      </Helmet>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow w-96 mb-4"
        autoComplete="off"
      >
        <h2 className="text-2xl mb-6 font-semibold text-center">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 w-full mb-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {message && (
          <p
            className={`text-sm text-center mb-2 ${
              messageType === "success" ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition flex items-center justify-center disabled:opacity-70"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      <button
        onClick={() => navigate("/login")}
        className="bg-gray-300 text-black w-96 py-2 rounded hover:bg-gray-400 transition"
      >
        Back to Login
      </button>
    </div>
  );
}
