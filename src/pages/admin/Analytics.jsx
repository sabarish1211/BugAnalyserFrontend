import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaBug, FaUsers, FaClock, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminAnalytics() {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({
    totalBugs: 0,
    resolvedBugs: 0,
    openBugs: 0,
    inProgressBugs: 0,
    avgResolutionTime: 0,
    bugsByPriority: { high: 0, medium: 0, low: 0 },
    bugsByTeam: [],
    recentTrends: []
  });

  const sidebarItems = [
    { title: "Manage Users", icon: <FaUsers size={20} />, link: "/admin/users" },
    { title: "Manage Projects", icon: <FaBug size={20} />, link: "/admin/projects" },
    { title: "Manage Teams", icon: <FaUsers size={20} />, link: "/admin/teams" },
    { title: "Analytics", icon: <FaChartLine size={20} />, link: "/admin/analytics" },
  ];

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axiosInstance.get('/api/analytics/admin');
        setAnalytics(res.data);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <LoadingSpinner />;

  const resolutionRate = analytics.totalBugs > 0 ? Math.round((analytics.resolvedBugs / analytics.totalBugs) * 100) : 0;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 fixed h-full flex flex-col shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Admin Panel</h1>
          </div>
          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="group flex items-center p-4 rounded-xl text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600/20 hover:to-purple-600/20 border border-transparent hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-800/50 group-hover:bg-gradient-to-br group-hover:from-indigo-500/20 group-hover:to-purple-600/20 flex items-center justify-center mr-4 transition-all duration-300">
                  <div className="text-indigo-400 group-hover:scale-110 transition-transform">{item.icon}</div>
                </div>
                <span className="font-semibold group-hover:translate-x-1 transition-transform">{item.title}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-slate-700/50">
          <div className="text-slate-400 text-sm text-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-4"></div>
            &copy; 2025 BugAnalyser
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent mb-2">Analytics Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-400">System-wide bug tracking and performance metrics</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Total Bugs", value: analytics.totalBugs, icon: FaBug, color: "from-blue-500 to-cyan-500", bgColor: "from-blue-500/10 to-cyan-500/10" },
            { title: "Resolved", value: analytics.resolvedBugs, icon: FaCheckCircle, color: "from-emerald-500 to-green-500", bgColor: "from-emerald-500/10 to-green-500/10" },
            { title: "In Progress", value: analytics.inProgressBugs, icon: FaClock, color: "from-amber-500 to-orange-500", bgColor: "from-amber-500/10 to-orange-500/10" },
            { title: "Open Bugs", value: analytics.openBugs, icon: FaExclamationTriangle, color: "from-red-500 to-rose-500", bgColor: "from-red-500/10 to-rose-500/10" }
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
                    <div className="text-3xl font-black text-slate-800 dark:text-white">{stat.value}</div>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{stat.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Priority Distribution */}
          <motion.div
            className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Bug Priority Distribution</h2>
            <div className="space-y-4">
              {Object.entries(analytics.bugsByPriority).map(([priority, count]) => (
                <div key={priority} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${
                      priority === 'high' ? 'bg-red-500' :
                      priority === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                    }`}></div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 capitalize">{priority} Priority</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          priority === 'high' ? 'bg-gradient-to-r from-red-500 to-rose-500' :
                          priority === 'medium' ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 
                          'bg-gradient-to-r from-green-500 to-emerald-500'
                        }`}
                        style={{ width: `${(count / analytics.totalBugs) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-slate-800 dark:text-white w-8">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Resolution Rate */}
          <motion.div
            className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Resolution Performance</h2>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-200 dark:text-slate-700"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray={`${resolutionRate}, 100`}
                    className="text-emerald-500"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-black text-slate-800 dark:text-white">{resolutionRate}%</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Resolution Rate</p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                Avg. Resolution Time: <span className="font-bold text-slate-700 dark:text-slate-300">{analytics.avgResolutionTime} days</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Team Performance */}
        <motion.div
          className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Team Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {analytics.bugsByTeam.map((team, index) => (
              <div key={team.name} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
                <h3 className="font-bold text-slate-800 dark:text-white mb-4">{team.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Total Bugs</span>
                    <span className="font-bold text-slate-800 dark:text-white">{team.bugs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Resolved</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{team.resolved}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(team.resolved / team.bugs) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-500 text-center">
                    {Math.round((team.resolved / team.bugs) * 100)}% Resolution Rate
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}