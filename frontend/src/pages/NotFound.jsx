import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
        <AlertCircle size={32} />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-950 tracking-tight">404 - Page Not Found</h1>
      <p className="mt-2 text-base text-gray-500 max-w-md">
        The page you are looking for doesn't exist or has been moved. Please check the URL or return to the dashboard.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md shadow-blue-100 hover:shadow-lg transition-all duration-200"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
