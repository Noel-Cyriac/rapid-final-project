// src/pages/NotFound.jsx
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      {/* ✅ Tab title */}
      <Helmet>
        <title>404 Not Found - FileShare App</title>
      </Helmet>

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">
        <h1 className="text-6xl font-extrabold mb-4 text-red-500 animate-pulse">
          404
        </h1>
        <p className="text-xl mb-4 text-gray-700">
          Oops! The page you are looking for doesn't exist.
        </p>
        <p className="text-gray-500 mb-6">
          It might have been moved, deleted, or you may have typed the URL
          incorrectly.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 text-white py-2 px-6 rounded-full hover:bg-blue-600 transition font-medium shadow-md"
        >
          Go Back Home
        </button>
        <p className="text-gray-400 mt-4 text-sm">
          Or check the URL and try again 😊
        </p>
      </div>
    </div>
  );
}
