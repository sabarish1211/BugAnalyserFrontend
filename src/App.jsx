import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { useAuth } from "./context/AuthContext";

// Common pages
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import LoadingSpinner from "./components/LoadingSpinner";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Tester pages
import TesterDashboard from "./pages/tester/Dashboard";
import AddBug from "./pages/tester/AddBug";
import Bugs from "./pages/tester/Bugs";
import ViewBug from "./pages/tester/ViewBug";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProjects from "./pages/admin/Projects";
import AdminTeams from "./pages/admin/Teams";
import AdminUsers from "./pages/admin/Users";
import AdminAnalytics from "./pages/admin/Analytics";

// Developer pages
import DeveloperDashboard from "./pages/developer/Dashboard";
import DeveloperBugs from "./pages/developer/ViewDevBug";
import UpdateBug from "./pages/developer/UpdateBug";
import ViewDevBug from "./pages/developer/ViewBug";

// Manager pages
import ManagerDashboard from "./pages/manager/Dashboard";
import ManagerProjects from "./pages/manager/Projects";
import TeamBugs from "./pages/manager/TeamBugs";
import TeamAnalytics from "./pages/manager/TeamAnalytics";


function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function App() {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  return (
    <ThemeProvider>
      <Router>
        <Suspense fallback={<LoadingSpinner />}>
          <Toaster position="top-center" />

          <Layout>
            <Routes>

              {/* ✅ Block public pages for logged in users */}
              <Route
                path="/"
                element={!user ? <Home /> : <Navigate to={`/${user.role}/dashboard`} replace />}
              />
              <Route
                path="/login"
                element={!user ? <Login /> : <Navigate to={`/${user.role}/dashboard`} replace />}
              />
              <Route
                path="/register"
                element={!user ? <Register /> : <Navigate to={`/${user.role}/dashboard`} replace />}
              />

              {/* ✅ Profile - Available to all logged-in users */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute roles={["admin", "manager", "developer", "tester"]}>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* ✅ Tester */}
              <Route
                path="/tester/dashboard"
                element={
                  <ProtectedRoute roles={["tester"]}>
                    <TesterDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tester/addbug"
                element={
                  <ProtectedRoute roles={["tester"]}>
                    <AddBug />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tester/bugs"
                element={
                  <ProtectedRoute roles={["tester"]}>
                    <Bugs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tester/viewbug/:id"
                element={
                  <ProtectedRoute roles={["tester"]}>
                    <ViewBug />
                  </ProtectedRoute>
                }
              />

              {/* ✅ Admin */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/projects"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminProjects />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/teams"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminTeams />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminAnalytics />
                  </ProtectedRoute>
                }
              />

              {/* ✅ Developer */}
              <Route
                path="/developer/dashboard"
                element={
                  <ProtectedRoute roles={["developer"]}>
                    <DeveloperDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/developer/view-bugs"
                element={
                  <ProtectedRoute roles={["developer"]}>
                    <DeveloperBugs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/developer/view-bug/:id"
                element={
                  <ProtectedRoute roles={["developer"]}>
                    <ViewDevBug />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/developer/update-bug/:id"
                element={
                  <ProtectedRoute roles={["developer"]}>
                    <UpdateBug />
                  </ProtectedRoute>
                }
              />

              {/* ✅ Manager */}
              <Route
                path="/manager/dashboard"
                element={
                  <ProtectedRoute roles={["manager"]}>
                    <ManagerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/manager/projects"
                element={
                  <ProtectedRoute roles={["manager"]}>
                    <ManagerProjects />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/manager/team-bugs"
                element={
                  <ProtectedRoute roles={["manager"]}>
                    <TeamBugs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/manager/analytics"
                element={
                  <ProtectedRoute roles={["manager"]}>
                    <TeamAnalytics />
                  </ProtectedRoute>
                }
              />

              {/* ✅ 404 - Catch all */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </Layout>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;
