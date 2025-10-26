import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBug, FaSearch, FaFilter, FaEye, FaCheckCircle, FaExclamationTriangle, FaClock } from "react-icons/fa";
import { getOpenBugs, updateBug } from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export default function Bugs() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const { user } = useAuth();

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const res = await getOpenBugs();
        setBugs(res.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load bugs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, []);

  const handleResolveBug = async (bugId) => {
    try {
      await updateBug(bugId, {
        status: "resolved",
        resolver: user.userId,
        resolvedDate: new Date().toISOString(),
      });
      setBugs(bugs.filter(bug => bug.bugId !== bugId));
      toast.success("Bug marked as resolved!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to resolve bug. Please try again.");
    }
  };

  const filteredBugs = bugs.filter((bug) => {
    const matchesSearch = bug.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || bug.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || bug.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (loading) return <LoadingSpinner />;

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
              <FaBug className="text-white text-2xl" />
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              My Bugs
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl">Track and manage your assigned issues</p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="relative flex gap-4 flex-wrap justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search bugs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-lg w-80"
            />
          </div>
          {["all", "open", "in progress", "resolved"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-6 py-3 rounded-2xl font-bold border-2 focus:outline-none transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${
                statusFilter === status
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-transparent shadow-cyan-500/30"
                  : "bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              {status.replace("-", " ").toUpperCase()}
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
                    {bug.priority === "high" ? <FaExclamationTriangle className="text-red-500" /> : 
                     bug.priority === "medium" ? <FaClock className="text-amber-500" /> : 
                     <FaCheckCircle className="text-green-500" />}
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                    bug.status === "resolved" ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white" :
                    bug.status === "in progress" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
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

                <div className="flex gap-2">
                  <Link
                    to={`/developer/viewbug/${bug.bugId}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <FaEye className="w-4 h-4" />
                    View
                  </Link>
                  <button
                    onClick={() => handleResolveBug(bug.bugId)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-green-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <FaCheckCircle className="w-4 h-4" />
                    Resolve
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredBugs.length === 0 && (
            <div className="col-span-full text-center py-20">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mx-auto mb-6">
                <FaBug className="text-6xl text-slate-400" />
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