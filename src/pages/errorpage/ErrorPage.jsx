import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-[#f73232]">404</h1>
      <h2 className="text-2xl font-semibold mt-4">Page Not Found!</h2>
      <p className="text-gray-500 mt-2 mb-6">Sorry, the page you are looking for doesn't exist.</p>
      <Link to="/" className="text-white font-medium bg-[#23BE0A] px-6 py-2 rounded-lg transition">Back to Home</Link>
    </div>
  );
};

export default ErrorPage;
