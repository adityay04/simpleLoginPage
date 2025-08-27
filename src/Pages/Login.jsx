import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // sample "database" values
  const sampleUser = {
    email: "test@popx.com",
    password: "123456"
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === sampleUser.email && password === sampleUser.password) {
      navigate("/settings"); // ✅ success → go to settings
    } else {
      alert("Invalid email or password. Try test@popx.com / 123456");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-2">Signin to your PopX account</h1>
      <p className="text-gray-600 mb-6">
        Use these test credentials: <br />
        <span className="font-mono">Email: test@popx.com</span> <br />
        <span className="font-mono">Password: 123456</span>
      </p>

      <form onSubmit={handleLogin} className="w-72 flex flex-col gap-4">
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded-md w-full"
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded-md w-full"
        />
        <button
          type="submit"
          className="bg-purple-600 text-white py-2 rounded-md w-full"
        >
          Login
        </button>
      </form>
    </div>
  );
}
