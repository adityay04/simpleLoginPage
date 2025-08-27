import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-2">Welcome to PopX</h1>
      <p className="text-gray-600 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <Link
        to="/signup"
        className="w-64 bg-purple-600 text-white py-3 rounded-md mb-3 text-center font-semibold"
      >
        Create Account
      </Link>

      <Link
        to="/login"
        className="w-64 bg-purple-200 text-purple-900 py-3 rounded-md text-center font-semibold"
      >
        Already Registered? Login
      </Link>
    </div>
  );
}
