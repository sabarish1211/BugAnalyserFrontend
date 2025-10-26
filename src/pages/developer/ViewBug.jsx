import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaBug, FaUser, FaEdit, FaClock, FaExclamationTriangle } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";

export default function ViewDevBug() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(""); // local status selection
  const [updating, setUpdating] = useState(false);

  const getBug = async (bugId) => axiosInstance.get(`/api/bugs/${bugId}`);

  const handleUpdateStatus = async () => {
    if (!status) return toast.error("Please select a status to update.");
    if (bug.status.toLowerCase() === "resolved") return;

    try {
      setUpdating(true);
      toast.loading("Updating bug...", { id: "update-bug" });
      const res = await axiosInstance.put(`/api/bugs/${id}`, { status });
      setBug(res.data);
      toast.success("Bug status updated!", { id: "update-bug" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to update bug status.", { id: "update-bug" });
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    const fetchBug = async () => {
      try {
        setLoading(true);
        const res = await getBug(id);
        setBug(res.data);
        setStatus(res.data.status);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load bug details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBug();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="p-8 text-center text-red-600 dark:text-red-400">{error}</div>;
  if (!bug) return <div className="p-8 text-center text-gray-600 dark:text-gray-300">Bug not found</div>;

  const isResolved = bug.status.toLowerCase() === "resolved";

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-4xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Navigation */}
        <div className="relative mb-8">
          <motion.button
            onClick={() => navigate("/developer/view-bugs")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Bugs
          </motion.button>
        </div>

        {/* Bug Details */}
        <motion.div 
          className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <motion.div 
            className="flex items-start gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-xl">
              <FaBug className="text-white text-2xl" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-black text-slate-800 dark:text-white mb-2">{bug.title}</h1>
              <p className="text-slate-600 dark:text-slate-400">Bug Details & Status Management</p>
            </div>
          </motion.div>

          {/* Status Controls */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Status</p>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                disabled={updating || isResolved}
                className="w-full bg-transparent text-slate-800 dark:text-white font-bold focus:outline-none cursor-pointer"
              >
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Priority</p>
              <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                bug.priority === "High" ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" :
                bug.priority === "Medium" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
              }`}>
                {bug.priority === "High" ? "🚨" : bug.priority === "Medium" ? "⚠️" : "🟢"}
                <span className="ml-2">{bug.priority || "Not set"}</span>
              </span>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Project</p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  {bug.project?.projectName?.[0] || "?"}
                </div>
                <span className="text-slate-700 dark:text-slate-300 font-semibold">
                  {bug.project?.projectName || "No Project"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Content Sections */}
          <motion.div 
            className="space-y-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {/* Description */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <FaEdit className="text-cyan-500" /> Description
              </h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{bug.description}</p>
            </div>

            {/* Reporter Info */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <FaUser className="text-emerald-500" /> Reporter
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                  {bug.reporter?.username?.[0]?.toUpperCase() || "?"}
                </div>
                <div>
                  <p className="text-slate-800 dark:text-white font-semibold">{bug.reporter?.username || "Unknown"}</p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Bug Reporter</p>
                </div>
              </div>
            </div>
          </motion.div>

          {!isResolved && (
            <motion.div 
              className="pt-6 border-t border-slate-200/50 dark:border-slate-700/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <motion.button
                onClick={handleUpdateStatus}
                disabled={updating}
                className={`px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-xl hover:shadow-2xl transition-all duration-300 ${updating ? "opacity-50 cursor-not-allowed" : ""}`}
                whileHover={{ scale: updating ? 1 : 1.05 }}
                whileTap={{ scale: updating ? 1 : 0.95 }}
              >
                {updating ? "Updating..." : "Update Bug Status"}
              </motion.button>
            </motion.div>
          )}

          {bug.history && bug.history.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">History</h2>
              <div className="space-y-3">
                {bug.history.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 transition-colors"
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <span className="font-medium text-gray-900 dark:text-white">{entry.user}</span> {entry.action}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(entry.timestamp).toLocaleString()}</p>
                    {entry.comment && <p className="mt-1 text-gray-700 dark:text-gray-300">{entry.comment}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}