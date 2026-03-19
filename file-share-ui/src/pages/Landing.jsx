import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async"; // ✅ Import Helmet

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6">
      
      {/* Set dynamic browser tab title */}
      <Helmet>
        <title>Share Files Securely - FileShare App</title>
      </Helmet>

      {/* Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl font-extrabold text-blue-600 mb-4">
          Share Files Securely
        </h1>
        <p className="text-gray-700 text-lg mb-8">
          Upload, share, and access your files safely from anywhere. Simple, fast, and encrypted file sharing for individuals and teams.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="bg-blue-500 text-white px-8 py-3 rounded-full hover:bg-blue-600 transition font-semibold shadow-md"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="border border-gray-400 px-8 py-3 rounded-full hover:bg-gray-100 transition font-semibold"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl text-center">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">Fast Uploads</h3>
          <p className="text-gray-600 text-sm">
            Upload your files quickly with our optimized cloud storage.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">Secure Sharing</h3>
          <p className="text-gray-600 text-sm">
            Share files with trusted links and optional password protection.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">Access Anywhere</h3>
          <p className="text-gray-600 text-sm">
            Access your files from any device, anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}
