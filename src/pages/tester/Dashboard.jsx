import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
import { Link } from "react-router-dom";

export default function TesterDashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    criticalBugs: 0,
    resolved: 0,
    inProgress: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const username = user?.username;

        if (!username) return;

        const res = await axiosInstance.get(`/api/bugs?reporterUsername=${username}`);
        const bugs = res.data;

        setStats({
          totalReports: bugs.length,
          criticalBugs: bugs.filter((b) => b.priority === "High").length,
          resolved: bugs.filter((b) => b.status === "Resolved").length,
          inProgress: bugs.filter((b) => b.status === "In Progress").length,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };
    fetchStats();
  }, []);

  const statItems = [
    {
      title: "Total Reports",
      value: stats.totalReports,
      icon: (
        <div className="bg-gradient-to-tr from-purple-400 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md" />
      ),
    },
    {
      title: "Critical Bugs",
      value: stats.criticalBugs,
      icon: (
        <div className="bg-gradient-to-tr from-red-400 to-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md" />
      ),
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: (
        <div className="bg-gradient-to-tr from-green-400 to-green-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md" />
      ),
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: (
        <div className="bg-gradient-to-tr from-yellow-400 to-yellow-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md" />
      ),
    },
  ];

  const actionItems = [
    {
      title: "Reported Bugs",
      desc: "View and track all reported bugs",
      link: "/tester/bugs",
      color: "blue",
    },
    {
      title: "Add New Bug",
      desc: "Report a new bug in the system",
      link: "/tester/addbug",
      color: "green",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12 text-center">
          <h1 className="text-6xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Tester Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
            Monitor and manage bug reports across all projects
          </p>
        </div>

        {/* Stats Overview */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { title: "Total Reports", value: stats.totalReports, color: "from-purple-500 to-indigo-500", icon: "📊" },
            { title: "Critical Bugs", value: stats.criticalBugs, color: "from-red-500 to-rose-500", icon: "🚨" },
            { title: "Resolved", value: stats.resolved, color: "from-emerald-500 to-green-500", icon: "✅" },
            { title: "In Progress", value: stats.inProgress, color: "from-amber-500 to-orange-500", icon: "⏳" }
          ].map((stat, i) => (
            <div
              key={i}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">{stat.title}</p>
                  <p className="text-4xl font-black text-slate-800 dark:text-white">{stat.value}</p>
                </div>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "View All Bugs", desc: "Track and monitor your reported bugs", link: "/tester/bugs", color: "from-blue-500 to-cyan-500", icon: "🐛" },
            { title: "Report New Bug", desc: "Submit a new bug report to the system", link: "/tester/addbug", color: "from-emerald-500 to-teal-500", icon: "➕" }
          ].map((action, i) => (
            <Link
              to={action.link}
              key={i}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              <div className="relative flex items-center gap-6">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 dark:group-hover:from-white dark:group-hover:to-slate-300 group-hover:bg-clip-text transition-all">
                    {action.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{action.desc}</p>
                </div>
                <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-2 transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
