import { useState, useEffect } from "react";
import axiosInstance from "../../api/axios";

export default function TesterAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.username) {
        throw new Error("User not found");
      }
      const response = await axiosInstance.get(`/api/analytics/tester/${user.username}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
      setAnalytics({ totalBugs: 0, bugsByPriority: {}, bugsByStatus: {}, avgResolutionTime: 0 });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  const priorityStats = [
    { label: "High Priority", value: analytics?.bugsByPriority?.High || 0, color: "from-red-500 to-rose-500" },
    { label: "Medium Priority", value: analytics?.bugsByPriority?.Medium || 0, color: "from-yellow-500 to-orange-500" },
    { label: "Low Priority", value: analytics?.bugsByPriority?.Low || 0, color: "from-green-500 to-emerald-500" }
  ];

  const statusStats = [
    { label: "Open", value: analytics?.bugsByStatus?.Open || 0, color: "from-blue-500 to-cyan-500" },
    { label: "In Progress", value: analytics?.bugsByStatus?.["In Progress"] || 0, color: "from-yellow-500 to-orange-500" },
    { label: "Resolved", value: analytics?.bugsByStatus?.Resolved || 0, color: "from-green-500 to-emerald-500" },
    { label: "Closed", value: analytics?.bugsByStatus?.Closed || 0, color: "from-gray-500 to-slate-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            My Bug Reports Analytics
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Track your bug reporting performance and statistics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Bugs by Priority</h3>
            <div className="space-y-4">
              {priorityStats.map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${stat.color}`}></div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{stat.label}</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Bugs by Status</h3>
            <div className="space-y-4">
              {statusStats.map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${stat.color}`}></div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{stat.label}</span>
                  </div>
                  <span className="text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Total Reports", value: analytics?.totalBugs || 0, color: "from-blue-500 to-cyan-500", icon: "📊" },
            { title: "High Priority", value: analytics?.bugsByPriority?.High || 0, color: "from-red-500 to-rose-500", icon: "🚨" },
            { title: "Resolved", value: analytics?.bugsByStatus?.Resolved || 0, color: "from-emerald-500 to-green-500", icon: "✅" },
            { title: "Average Resolution", value: `${analytics?.avgResolutionTime || 0}d`, color: "from-purple-500 to-indigo-500", icon: "⏱️" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">{stat.title}</p>
                  <p className="text-3xl font-black text-slate-800 dark:text-white">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}