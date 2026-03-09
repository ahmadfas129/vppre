"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid admin credentials");
      } else {
        // Verify user is admin by fetching session
        const sessionResponse = await fetch("/api/auth/session");
        const sessionData = await sessionResponse.json();
        
        if (sessionData?.user?.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          setError("Access denied. Admin privileges required.");
          await signIn("credentials", { redirect: false }); // Sign out non-admin
        }
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark to-secondary py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 animate-fade-in">
        <div>
          <div className="text-center text-7xl mb-6">🔐</div>
          <h2 className="mt-6 text-center text-4xl font-extrabold text-white">
            Admin Login
          </h2>
          <p className="mt-4 text-center text-base text-gray-200">
            Access restricted to administrators only
          </p>
          <div className="mt-4 text-center text-sm text-gray-300 bg-white/10 p-3 rounded-lg">
            <p className="font-semibold">Demo Admin Credentials:</p>
            <p>Email: admin@vppre.com</p>
            <p>Password: @Abc123456</p>
          </div>
        </div>

        <form className="mt-8 space-y-6 bg-white p-8 md:p-10 rounded-2xl shadow-2xl" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-textPrimary mb-2">
                Admin Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                placeholder="admin@vppre.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-textPrimary mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-dark to-secondary text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? "Signing in..." : "Sign In as Admin 🔐"}
          </button>

          <div className="text-center text-sm text-textSecondary">
            <p>Not an admin? <Link href="/login" className="text-primary hover:text-secondary font-semibold">Login as user</Link></p>
          </div>
        </form>

        <div className="text-center">
          <Link href="/" className="text-gray-300 hover:text-white text-sm">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
