import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaBug, FaUsers, FaClock, FaCheckCircle, FaUser } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function TeamAnalytics() {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({
    teamBugs: 0,
    resolvedBugs: 0,
    openBugs: 0,
    inProgressBugs: 0,
    avgResolutionTime: 0,
    teamMembers: [],
    projectPerformance: [],
    weeklyTrends: []
  });

  useEffect(() => {
    const fetchTeamAnalytics = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const teamId = user?.team?.teamId || 1; // Default to team 1 if no team
        const res = await axiosInstance.get(`/api/analytics/team/${teamId}`);
        setAnalytics(res.data);
      } catch (err) {
        console.error("Failed to fetch team analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeamAnalytics();
  }, []);

  if (loading) return <LoadingSpinner />;

  const resolutionRate = analytics.teamBugs > 0 ? Math.round((analytics.resolvedBugs / analytics.teamBugs) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Header */}
        <motion.div 
          className="relative mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-xl">
              <FaChartLine className="text-white text-2xl" />
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Team Analytics
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl">Performance metrics for your team</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Team Bugs", value: analytics.teamBugs, icon: FaBug, color: "from-blue-500 to-cyan-500" },
            { title: "Resolved", value: analytics.resolvedBugs, icon: FaCheckCircle, color: "from-emerald-500 to-green-500" },
            { title: "In Progress", value: analytics.inProgressBugs, icon: FaClock, color: "from-amber-500 to-orange-500" },
            { title: "Open Bugs", value: analytics.openBugs, icon: FaBug, color: "from-red-500 to-rose-500" }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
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

        {/* Team Performance & Resolution Rate */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Team Members Performance */}
          <motion.div
            className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Team Member Performance</h2>
            <div className="space-y-4">
              {analytics.teamMembers && analytics.teamMembers.length > 0 ? analytics.teamMembers.map((member, index) => (
                <div key={member.name} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                        {member.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white">{member.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-800 dark:text-white">{member.resolved}/{member.assigned}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Resolved/Assigned</p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(member.resolved / member.assigned) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8">
                  <p className="text-slate-500 dark:text-slate-400">No team member data available</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Resolution Rate */}
          <motion.div
            className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Team Resolution Rate</h2>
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
                    stroke="url(#teamGradient)"
                    strokeWidth="2"
                    strokeDasharray={`${resolutionRate}, 100`}
                  />
                  <defs>
                    <linearGradient id="teamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-black text-slate-800 dark:text-white">{resolutionRate}%</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Team Resolution Rate</p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                Avg. Resolution Time: <span className="font-bold text-slate-700 dark:text-slate-300">{analytics.avgResolutionTime} days</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Project Performance */}
        <motion.div
          className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Project Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {analytics.projectPerformance && analytics.projectPerformance.length > 0 ? analytics.projectPerformance.map((project, index) => (
              <div key={project.name} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
                <h3 className="font-bold text-slate-800 dark:text-white mb-4">{project.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Total Bugs</span>
                    <span className="font-bold text-slate-800 dark:text-white">{project.bugs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Resolved</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{project.resolved}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(project.resolved / project.bugs) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-500 text-center">
                    {Math.round((project.resolved / project.bugs) * 100)}% Complete
                  </p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8">
                <p className="text-slate-500 dark:text-slate-400">No project performance data available</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}