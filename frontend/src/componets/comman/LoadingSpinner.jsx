
export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-gray-500">
      <div className="relative flex items-center justify-center mb-5">
        {/* Outer glowing pulsing ring */}
        <div className="absolute w-16 h-16 bg-blue-50 rounded-full animate-ping opacity-60"></div>
        {/* Inner spinning gradient ring */}
        <div className="relative w-12 h-12 rounded-full border-3 border-gray-100 border-t-blue-600 animate-spin shadow-sm"></div>
      </div>
      <p className="text-sm font-semibold text-gray-500 animate-pulse tracking-wide">{message}</p>
    </div>
  );
}
