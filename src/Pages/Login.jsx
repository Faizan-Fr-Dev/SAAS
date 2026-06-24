import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      users.push(formData);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registration successful! Please login.");
      setIsRegistering(false);
    } else {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        navigate("/");
      } else {
        alert("Invalid email or password");
      }
    }
  };

  return (
    <section className="bg-black text-white min-h-screen flex justify-center items-center px-4">
      <div className="bg-[#0d0d0d] p-10 rounded-2xl shadow-[0_0_25px_rgba(255,102,0,0.3)] w-full max-w-md">
        <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
          {isRegistering ? "Register" : "Login"}
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {isRegistering && (
            <div>
              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] text-white border-none focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] text-white border-none focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] text-white border-none focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 transition"
          >
            {isRegistering ? "Register" : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-5">
          {isRegistering ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button 
            type="button"
            onClick={() => setIsRegistering(!isRegistering)} 
            className="text-orange-500 hover:underline"
          >
            {isRegistering ? "Login here" : "Register here"}
          </button>
        </p>
        <p className="text-center text-gray-400 text-sm mt-2">
          <Link to="/" className="text-orange-500 hover:underline">
            Back to Home
          </Link>
        </p>
      </div>
    </section>
  );
}
