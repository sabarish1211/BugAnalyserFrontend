import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBug, FaCheckCircle, FaClock, FaChartLine } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function DeveloperDashboard() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const username = user?.username;
        if (!username) return;

        const res = await axiosInstance.get(`/api/bugs/developer?username=${username}`);
        setBugs(res.data);
      } catch (err) {
        console.error("Failed to fetch bugs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, []);

  const activeBugs = bugs.filter(b => b.status !== "Resolved");
  const resolvedBugs = bugs.filter(b => b.status === "Resolved");

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-3xl shadow-xl">
              👨💻
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Developer Dashboard
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
            Manage bugs assigned to your projects
          </p>
        </div>

        {/* Stats Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {[
            { title: "Active Bugs", count: activeBugs.length, icon: FaBug, color: "from-red-500 to-rose-500", bgColor: "from-red-500/10 to-rose-500/10" },
            { title: "In Progress", count: bugs.filter(b => b.status === "In Progress").length, icon: FaClock, color: "from-amber-500 to-orange-500", bgColor: "from-amber-500/10 to-orange-500/10" },
            { title: "Resolved", count: resolvedBugs.length, icon: FaCheckCircle, color: "from-emerald-500 to-green-500", bgColor: "from-emerald-500/10 to-green-500/10" },
            { title: "Total Bugs", count: bugs.length, icon: FaChartLine, color: "from-blue-500 to-cyan-500", bgColor: "from-blue-500/10 to-cyan-500/10" }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <stat.icon size={20} />
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-slate-800 dark:text-white">{stat.count}</div>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{stat.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/developer/view-bugs"
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300 block"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <FaBug className="text-white text-2xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 dark:group-hover:from-white dark:group-hover:to-slate-300 group-hover:bg-clip-text transition-all">
                    View All Bugs
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    Manage and update bug status for your assigned projects
                  </p>
                  <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-semibold group-hover:translate-x-2 transition-all duration-300">
                    View Bugs
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <FaChartLine className="text-white text-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  Performance Summary
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Track your bug resolution progress and statistics
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Resolution Rate</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {bugs.length > 0 ? Math.round((resolvedBugs.length / bugs.length) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${bugs.length > 0 ? (resolvedBugs.length / bugs.length) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Personal Analytics */}
        <motion.div
          className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-8 text-center">
            Personal Analytics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Weekly Progress */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Bugs Resolved</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Avg. Resolution Time</span>
                  <span className="font-bold text-slate-800 dark:text-white">2.3 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Productivity</span>
                  <span className="font-bold text-cyan-600 dark:text-cyan-400">+15%</span>
                </div>
              </div>
            </div>

            {/* Priority Breakdown */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Priority Breakdown</h3>
              <div className="space-y-3">
                {[
                  { priority: 'High', count: bugs.filter(b => b.priority === 'High').length, color: 'bg-red-500' },
                  { priority: 'Medium', count: bugs.filter(b => b.priority === 'Medium').length, color: 'bg-amber-500' },
                  { priority: 'Low', count: bugs.filter(b => b.priority === 'Low').length, color: 'bg-green-500' }
                ].map(item => (
                  <div key={item.priority} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="text-slate-600 dark:text-slate-400">{item.priority}</span>
                    </div>
                    <span className="font-bold text-slate-800 dark:text-white">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Achievement</h3>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🏆</span>
                </div>
                <p className="font-bold text-slate-800 dark:text-white mb-1">Bug Crusher</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Resolved 10+ bugs this month</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
