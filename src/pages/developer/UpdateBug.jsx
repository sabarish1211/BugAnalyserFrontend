import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaEdit, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import { getBugById, updateBug } from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function UpdateBug() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bug, setBug] = useState({ title: "", description: "", status: "", comment: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchBug = async () => {
      try {
        const res = await getBugById(id);
        setBug(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load bug details");
      } finally {
        setLoading(false);
      }
    };
    fetchBug();
  }, [id]);

  const validateForm = () => {
    if (!bug.status) {
      setError("Please select a status");
      return false;
    }
    if (!bug.comment?.trim()) {
      setError("Please add a comment explaining the update");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setSubmitting(true);
    setError(null);
    
    try {
      await updateBug(id, bug);
      setSuccessMessage("Bug updated successfully!");
      setTimeout(() => {
        navigate("/developer/bugs");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update bug");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-4xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12">
          <motion.button
            onClick={() => navigate("/developer/bugs")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold mb-6"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Bugs
          </motion.button>
          <div className="text-center">
            <motion.div 
              className="inline-flex items-center gap-3 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-xl">
                <FaEdit className="text-white text-2xl" />
              </div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Update Bug #{id}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <motion.div 
            className="relative mb-8 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur-sm border border-red-200/50 dark:border-red-700/50 rounded-2xl text-red-600 dark:text-red-400 shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white">
                <FaExclamationTriangle className="w-4 h-4" />
              </div>
              <p className="font-semibold">{error}</p>
            </div>
          </motion.div>
        )}

        {successMessage && (
          <motion.div 
            className="relative mb-8 p-4 bg-emerald-50/80 dark:bg-emerald-900/30 backdrop-blur-sm border border-emerald-200/50 dark:border-emerald-700/50 rounded-2xl text-emerald-600 dark:text-emerald-400 shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                <FaCheckCircle className="w-4 h-4" />
              </div>
              <p className="font-semibold">{successMessage}</p>
            </div>
          </motion.div>
        )}

        {/* Form */}
        <motion.div 
          className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <form onSubmit={handleSubmit}>
            <div className="p-8 space-y-8">
              {/* Title */}
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  🏷️ Bug Title
                </label>
                <input
                  type="text"
                  value={bug.title}
                  className="block w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-slate-100/50 dark:bg-slate-700/50 px-4 py-4 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-lg disabled:opacity-75"
                  disabled
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  📝 Description
                </label>
                <textarea
                  value={bug.description}
                  rows={4}
                  className="block w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-slate-100/50 dark:bg-slate-700/50 px-4 py-4 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-lg disabled:opacity-75 resize-none"
                  disabled
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Status */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                    🔄 Status
                  </label>
                  <select
                    value={bug.status}
                    onChange={(e) => { setError(null); setBug({ ...bug, status: e.target.value }); }}
                    className="block w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-4 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-lg"
                  >
                    <option value="">Select status</option>
                    <option value="in progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                    💬 Comment <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={bug.comment || ""}
                    onChange={(e) => { setError(null); setBug({ ...bug, comment: e.target.value }); }}
                    rows={4}
                    placeholder="Explain your update (required)"
                    className="block w-full rounded-2xl border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-4 py-4 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all shadow-lg placeholder-slate-400 dark:placeholder-slate-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-8 py-6 bg-slate-50/50 dark:bg-slate-800/50 backdrop-blur-sm border-t border-slate-200/30 dark:border-slate-700/30 flex justify-end gap-4">
              <motion.button
                type="button"
                onClick={() => navigate("/developer/bugs")}
                className="px-8 py-4 rounded-2xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-all font-semibold shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                disabled={submitting}
                className={`px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-xl hover:shadow-2xl transition-all duration-300 ${submitting ? "opacity-50 cursor-not-allowed" : ""}`}
                whileHover={{ scale: submitting ? 1 : 1.05 }}
                whileTap={{ scale: submitting ? 1 : 0.95 }}
              >
                {submitting ? "Updating..." : "Update Bug"}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
