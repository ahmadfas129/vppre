"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchUserData();
    }
  }, [status, router]);

  const fetchUserData = async () => {
    try {
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⚡</div>
          <p className="text-textSecondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light to-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary mb-4">
            Welcome back, {session.user.name}!
          </h1>
          <p className="text-lg md:text-xl text-textSecondary">
            Manage your energy assets and monitor your performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider">Total Assets</h3>
              <span className="text-4xl">⚡</span>
            </div>
            <p className="text-4xl font-extrabold text-textPrimary">
              {userData?.energyAssets?.length || 0}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider">Total Capacity</h3>
              <span className="text-4xl">🔋</span>
            </div>
            <p className="text-4xl font-extrabold text-textPrimary">
              {userData?.energyAssets?.reduce((sum: number, asset: any) => sum + (asset.capacity || 0), 0).toFixed(1) || 0} kW
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider">Subscription</h3>
              <span className="text-4xl">💳</span>
            </div>
            <p className="text-2xl font-bold text-primary capitalize">
              {userData?.subscription?.plan || "None"}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-textSecondary uppercase tracking-wider">Status</h3>
              <span className="text-4xl">✓</span>
            </div>
            <p className="text-2xl font-bold text-secondary capitalize">
              {userData?.subscription?.status || "Inactive"}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Energy Assets */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 hover:shadow-2xl transition-all">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl lg:text-3xl font-bold text-textPrimary">Energy Assets</h2>
                <button className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-xl text-sm font-bold hover:shadow-lg transform hover:-translate-y-1 transition-all">
                  + Add Asset
                </button>
              </div>

              {userData?.energyAssets && userData.energyAssets.length > 0 ? (
                <div className="space-y-4">
                  {userData.energyAssets.map((asset: any) => (
                    <div key={asset.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-textPrimary">{asset.name}</h3>
                          <p className="text-sm text-textSecondary capitalize">
                            {asset.type} • {asset.capacity} kW • {asset.status}
                          </p>
                        </div>
                        <button className="text-primary font-bold hover:text-secondary transition-colors">
                          Manage →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-7xl mb-6">🌱</div>
                  <p className="text-textSecondary text-lg mb-6">No energy assets registered yet</p>
                  <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all">
                    Register Your First Asset
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Overview */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
              <h2 className="text-2xl font-bold text-textPrimary mb-6">Account Overview</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-textSecondary">Email</p>
                  <p className="font-medium text-textPrimary">{session.user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Member Since</p>
                  <p className="font-medium text-textPrimary">
                    {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
              <h2 className="text-2xl font-bold text-textPrimary mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left px-6 py-4 rounded-xl hover:bg-light font-medium transition-all hover:shadow-md">
                  📊 View Analytics
                </button>
                <button className="w-full text-left px-6 py-4 rounded-xl hover:bg-light font-medium transition-all hover:shadow-md">
                  💳 Billing History
                </button>
                <button className="w-full text-left px-6 py-4 rounded-xl hover:bg-light font-medium transition-all hover:shadow-md">
                  ⚙️ Account Settings
                </button>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full text-left px-6 py-4 rounded-xl hover:bg-red-50 text-red-600 font-bold transition-all hover:shadow-md"
                >
                  🚪 Logout
                </button>
              </div>
            </div>

            {/* Subscription Card */}
            {!userData?.subscription && (
              <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl shadow-2xl p-8 hover:scale-105 transition-all">
                <h3 className="text-2xl font-bold mb-3">Upgrade Your Plan</h3>
                <p className="text-base mb-6 opacity-95">
                  Access advanced features and analytics
                </p>
                <a
                  href="/pricing"
                  className="block w-full bg-white text-primary text-center py-3 rounded-xl font-bold hover:bg-light hover:shadow-lg transition-all transform hover:scale-105"
                >
                  View Plans
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
