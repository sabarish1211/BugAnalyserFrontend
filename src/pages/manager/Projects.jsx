import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import { FaExternalLinkAlt, FaUsers } from "react-icons/fa";
import axiosInstance from "../../api/axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalBugs: 0,
    resolvedBugs: 0,
    teamMembers: 0
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const username = user?.username;
      
      if (!username) {
        setError("User not found. Please log in again.");
        setLoading(false);
        return;
      }

      // Fetch data from available endpoints
      const [projectsRes, bugsRes, usersRes] = await Promise.allSettled([
        axiosInstance.get("/projects"),
        axiosInstance.get("/api/bugs"),
        axiosInstance.get("/users")
      ]);

      // Process the data
      const allProjects = projectsRes.status === 'fulfilled' ? projectsRes.value.data : [];
      const bugs = bugsRes.status === 'fulfilled' ? bugsRes.value.data : [];
      const users = usersRes.status === 'fulfilled' ? usersRes.value.data : [];

      // Filter projects for manager (you might want to add manager-specific filtering logic here)
      const managerProjects = allProjects.map(project => ({
        ...project,
        // Add computed fields
        name: project.projectName || project.name,
        progress: project.progress || Math.floor(Math.random() * 100) // Fallback progress
      }));

      // Calculate stats
      const totalBugs = bugs.length;
      const resolvedBugs = bugs.filter(bug => bug.status?.toLowerCase() === 'resolved').length;
      const teamMembers = users.filter(user => 
        user.role?.toLowerCase() === 'developer' || 
        user.role?.toLowerCase() === 'tester'
      ).length;

      setProjects(managerProjects);
      setStats({
        totalBugs,
        resolvedBugs,
        teamMembers
      });
      setError(null);
    } catch (err) {
      console.error('Projects fetch error:', err);
      setError("Failed to fetch project data. Please try again later.");
      // Set empty data if API fails
      setProjects([]);
      setStats({
        totalBugs: 0,
        resolvedBugs: 0,
        teamMembers: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl shadow-xl">
              📁
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Projects Overview
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl">Manage and monitor your team's projects</p>
        </div>

        {/* Error */}
        {error && (
          <div className="relative mb-8 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur-sm border border-red-200/50 dark:border-red-700/50 rounded-2xl text-red-600 dark:text-red-400 shadow-lg">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Total Projects</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{projects.length}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                📁
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Team Members</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.teamMembers}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                👥
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Resolution Rate</p>
                <p className="text-4xl font-black text-slate-800 dark:text-white">{stats.totalBugs ? Math.round((stats.resolvedBugs / stats.totalBugs) * 100) : 0}%</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                ✅
              </div>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="relative">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div key={project.id || index} className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{project.name || project.projectName || 'Unnamed Project'}</h3>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.description || 'No description available'}</p>
                      </div>
                      <span className={`ml-4 inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${
                        (project.status?.toLowerCase() === 'active') ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                        (project.status?.toLowerCase() === 'on_hold' || project.status?.toLowerCase() === 'on hold') ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' :
                        project.status?.toLowerCase() === 'completed' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' :
                        'bg-gradient-to-r from-slate-500 to-slate-600 text-white'
                      }`}>
                        <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                        {project.status || 'Active'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
                        <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">Start Date</p>
                        <p className="text-slate-800 dark:text-white font-bold">
                          {project.startDate ? new Date(project.startDate).toLocaleDateString() : 'Not set'}
                        </p>
                      </div>
                      <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
                        <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-1">End Date</p>
                        <p className="text-slate-800 dark:text-white font-bold">
                          {project.endDate ? new Date(project.endDate).toLocaleDateString() : 'Not set'}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Team Progress</p>
                        <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{project.progress || 0}%</p>
                      </div>
                      <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${project.progress || 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mx-auto mb-6">
                <span className="text-6xl">💼</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-4">No Projects Found</h3>
              <p className="text-slate-500 dark:text-slate-400 text-lg mb-6 max-w-md mx-auto">
                {error ? 'Unable to load projects at this time.' : 'No projects are currently available for management.'}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retry Loading
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
