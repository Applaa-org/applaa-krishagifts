import { Link } from "@tanstack/react-router";
import { useEffect } from "react";

const NotFound = () => {
  // In TanStack Router, use `router.state.location.pathname` or `useRouterState` for location
  // For a simple 404, we can just log a generic message or omit the specific path logging if not easily accessible.
  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route.");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
      <div className="text-center bg-white rounded-xl shadow-lg p-8 max-w-md">
        <h1 className="text-5xl font-bold mb-4 text-pink-600">404</h1>
        <p className="text-xl text-gray-700 mb-6">Oops! Page not found</p>
        <Link to="/" className="text-blue-500 hover:text-blue-700 underline text-lg">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;