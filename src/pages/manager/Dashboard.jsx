import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function ManagerDashboard() {
  const [stats, setStats] = useState({
    teamMembers: 0,
    activeProjects: 0,
    openBugs: 0,
    resolvedThisWeek: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const username = user?.username;
        
        if (!username) {
          setError("User not found. Please log in again.");
          setLoading(false);
          return;
        }

        // Fetch data from multiple endpoints to build dashboard stats
        const [bugsRes, projectsRes, usersRes] = await Promise.allSettled([
          axiosInstance.get("/api/bugs"),
          axiosInstance.get("/projects"),
          axiosInstance.get("/users")
        ]);

        // Process bugs data
        const bugs = bugsRes.status === 'fulfilled' ? bugsRes.value.data : [];
        const projects = projectsRes.status === 'fulfilled' ? projectsRes.value.data : [];
        const users = usersRes.status === 'fulfilled' ? usersRes.value.data : [];

        // Calculate stats
        const openBugs = bugs.filter(bug => bug.status?.toLowerCase() !== 'resolved').length;
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const resolvedThisWeek = bugs.filter(bug => 
          bug.status?.toLowerCase() === 'resolved' && 
          new Date(bug.updatedAt || bug.createdAt) >= oneWeekAgo
        ).length;
        
        const activeProjects = projects.filter(project => 
          project.status?.toLowerCase() === 'active'
        ).length;
        
        const teamMembers = users.filter(user => 
          user.role?.toLowerCase() === 'developer' || 
          user.role?.toLowerCase() === 'tester'
        ).length;

        setStats({
          teamMembers,
          activeProjects,
          openBugs,
          resolvedThisWeek
        });
        setError(null);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
        setError("Failed to load dashboard data. Some features may be limited.");
        // Set default stats if API fails
        setStats({
          teamMembers: 0,
          activeProjects: 0,
          openBugs: 0,
          resolvedThisWeek: 0
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl shadow-xl">
                📊
              </div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Manager Dashboard
              </h1>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
              Monitor team performance and manage project progress
            </p>
          </div>
          
          {/* Controls */}
          <div className="flex justify-center">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-2xl text-slate-700 dark:text-slate-300 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh Data
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="relative mb-8 p-6 bg-gradient-to-r from-amber-50/80 to-orange-50/80 dark:from-amber-900/30 dark:to-orange-900/30 backdrop-blur-sm border border-amber-200/50 dark:border-amber-700/50 rounded-2xl shadow-lg">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-amber-800 dark:text-amber-200 font-bold mb-1">Data Loading Issue</h3>
                <p className="text-amber-700 dark:text-amber-300 text-sm">{error}</p>
                <p className="text-amber-600 dark:text-amber-400 text-xs mt-2">The dashboard is showing available data. Some statistics may be incomplete.</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {!error && (
            <div className="col-span-full mb-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                Dashboard data loaded successfully
              </div>
            </div>
          )}
          {/* Team Members */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Team Members</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.teamMembers}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                👥
              </div>
            </div>
          </div>

          {/* Active Projects */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Active Projects</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.activeProjects}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                📁
              </div>
            </div>
          </div>

          {/* Open Bugs */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Open Bugs</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.openBugs}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                🐛
              </div>
            </div>
          </div>

          {/* Resolved This Week */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Resolved This Week</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.resolvedThisWeek}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                ✅
              </div>
            </div>
          </div>
      </div>

        {/* Quick Actions */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <Link
            to="/manager/team-bugs"
            className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                🐛
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 dark:group-hover:from-white dark:group-hover:to-slate-300 group-hover:bg-clip-text transition-all">
                  Team Bugs
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">View and manage bugs assigned to your team</p>
              </div>
              <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-2 transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            to="/manager/projects"
            className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                📁
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 dark:group-hover:from-white dark:group-hover:to-slate-300 group-hover:bg-clip-text transition-all">
                  Projects
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Monitor and manage project progress</p>
              </div>
              <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-2 transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            to="/manager/analytics"
            className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                📊
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 dark:group-hover:from-white dark:group-hover:to-slate-300 group-hover:bg-clip-text transition-all">
                  Team Analytics
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">View team performance metrics and insights</p>
              </div>
              <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-2 transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
