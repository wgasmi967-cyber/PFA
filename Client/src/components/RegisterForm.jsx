// src/components/RegisterForm.jsx
import { useState } from "react";

export default function RegisterForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        required
        className="p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        required
        className="p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
        className="p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <button
        type="submit"
        className="p-3 bg-primary hover:bg-orange-600 text-white rounded-md text-base font-semibold transition-colors"
      >
        Sign Up
      </button>
    </form>
  );
}
