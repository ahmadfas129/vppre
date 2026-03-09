"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSubscriptions: 0,
    totalRevenue: 0,
    activeAssets: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    } else if (status === "authenticated") {
      if (session?.user?.role !== "admin") {
        router.push("/");
      } else {
        fetchAdminData();
      }
    }
  }, [status, session, router]);

  const fetchAdminData = async () => {
    try {
      const response = await fetch("/api/admin/dashboard");
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
        setStats(data.stats || stats);
      }
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setUsers(users.filter(user => user.id !== userId));
        alert("User deleted successfully");
      }
    } catch (error) {
      alert("Error deleting user");
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🔐</div>
          <p className="text-textSecondary">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session || session.user.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-light">
      {/* Admin Header */}
      <div className="bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm opacity-75">Welcome, {session.user.name}</p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-textSecondary">Total Users</h3>
              <span className="text-2xl">👥</span>
            </div>
            <p className="text-3xl font-bold text-textPrimary">{stats.totalUsers}</p>
            <p className="text-xs text-green-600 mt-2">+12% this month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-textSecondary">Subscriptions</h3>
              <span className="text-2xl">💳</span>
            </div>
            <p className="text-3xl font-bold text-textPrimary">{stats.totalSubscriptions}</p>
            <p className="text-xs text-green-600 mt-2">+8% this month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-textSecondary">Monthly Revenue</h3>
              <span className="text-2xl">💰</span>
            </div>
            <p className="text-3xl font-bold text-textPrimary">${stats.totalRevenue}</p>
            <p className="text-xs text-green-600 mt-2">+15% this month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-textSecondary">Active Assets</h3>
              <span className="text-2xl">⚡</span>
            </div>
            <p className="text-3xl font-bold text-textPrimary">{stats.activeAssets}</p>
            <p className="text-xs text-green-600 mt-2">+20% this month</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-6 py-4 text-sm font-medium ${activeTab === "overview" ? "border-b-2 border-primary text-primary" : "text-textSecondary hover:text-textPrimary"}`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("users")}
                className={`px-6 py-4 text-sm font-medium ${activeTab === "users" ? "border-b-2 border-primary text-primary" : "text-textSecondary hover:text-textPrimary"}`}
              >
                Users
              </button>
              <button
                onClick={() => setActiveTab("subscriptions")}
                className={`px-6 py-4 text-sm font-medium ${activeTab === "subscriptions" ? "border-b-2 border-primary text-primary" : "text-textSecondary hover:text-textPrimary"}`}
              >
                Subscriptions
              </button>
              <button
                onClick={() => setActiveTab("logs")}
                className={`px-6 py-4 text-sm font-medium ${activeTab === "logs" ? "border-b-2 border-primary text-primary" : "text-textSecondary hover:text-textPrimary"}`}
              >
                Activity Logs
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div>
                <h2 className="text-xl font-bold text-textPrimary mb-4">Platform Overview</h2>
                <div className="space-y-4">
                  <div className="bg-light p-4 rounded-lg">
                    <h3 className="font-semibold text-textPrimary mb-2">Recent Activity</h3>
                    <p className="text-textSecondary">Platform analytics and recent activity will be displayed here.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div>
                <h2 className="text-xl font-bold text-textPrimary mb-4">User Management</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Role</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Joined</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-light">
                          <td className="py-3 px-4 text-sm text-textPrimary">{user.name}</td>
                          <td className="py-3 px-4 text-sm text-textSecondary">{user.email}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === "admin" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-textSecondary">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-600 hover:text-red-800 text-sm font-semibold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "subscriptions" && (
              <div>
                <h2 className="text-xl font-bold text-textPrimary mb-4">Subscription Management</h2>
                <p className="text-textSecondary">Subscription data will be displayed here.</p>
              </div>
            )}

            {activeTab === "logs" && (
              <div>
                <h2 className="text-xl font-bold text-textPrimary mb-4">Activity Logs</h2>
                <p className="text-textSecondary">System activity logs will be displayed here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
