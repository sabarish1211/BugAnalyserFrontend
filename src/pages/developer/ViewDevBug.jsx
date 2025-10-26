import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBug, FaEye, FaExclamationTriangle, FaClock, FaCheckCircle } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function DeveloperBugs() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.username) {
          setError("User not found. Please log in again.");
          return;
        }

        const res = await axiosInstance.get(`/api/bugs/developer?username=${user.username}`);
        setBugs(res.data);
      } catch (err) {
        console.error("Failed to fetch bugs:", err);
        setError("Failed to load bugs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-red-600 mt-8">{error}</p>;

  const filteredBugs = bugs.filter((bug) => {
    if (filter === "all") return true;
    if (filter === "open") return bug.status.toLowerCase() === "open";
    if (filter === "in-progress") return bug.status.toLowerCase() === "in progress";
    if (filter === "resolved") return bug.status.toLowerCase() === "resolved";
    return true;
  });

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
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-3xl shadow-xl">
              <FaBug className="text-white text-2xl" />
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              My Bugs
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl">All bugs for projects assigned to you</p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="relative flex gap-4 flex-wrap justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {["all", "open", "in-progress", "resolved"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-2xl font-bold border-2 focus:outline-none transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${
                filter === f
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-transparent shadow-cyan-500/30"
                  : "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              {f.replace("-", " ").toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* Bugs Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredBugs.map((bug, index) => (
            <motion.div
              key={bug.bugId}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white line-clamp-2 flex-1">{bug.title}</h3>
                  <div className="ml-3 text-2xl">
                    {bug.priority === "High" ? <FaExclamationTriangle className="text-red-500" /> : 
                     bug.priority === "Medium" ? <FaClock className="text-amber-500" /> : 
                     <FaCheckCircle className="text-green-500" />}
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                    bug.status === "Resolved" ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white" :
                    bug.status === "In Progress" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                    "bg-gradient-to-r from-red-500 to-rose-500 text-white"
                  }`}>
                    <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                    {bug.status}
                  </span>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                        {bug.project?.projectName?.[0] || "?"}
                      </div>
                      <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                        {bug.project?.projectName || "No Project"}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      Priority: {bug.priority || "Not set"}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/developer/view-bug/${bug.bugId}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <FaEye className="w-4 h-4" />
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
          
          {filteredBugs.length === 0 && (
            <div className="col-span-full text-center py-20">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mx-auto mb-6">
                <span className="text-6xl">🔍</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xl mb-4">No bugs found</p>
              <p className="text-slate-400 dark:text-slate-500">Try adjusting your filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}