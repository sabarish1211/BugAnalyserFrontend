import React, { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../api/axios"; // your axios instance that attaches token header

const AuthContext = createContext();

function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const pad = base64.length % 4;
    const padded = base64 + (pad ? "=".repeat(4 - pad) : "");
    const json = atob(padded);
    return JSON.parse(json);
  } catch (error) {
    console.warn("Failed to decode JWT:", error);
    return null;
  }
}

function normalizeRole(r) {
  if (!r) return null;
  let rr = String(r);
  rr = rr.replace(/^ROLE_/, "").toLowerCase();
  if (rr === "pm") rr = "manager";
  return rr;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  // critical: start in loading true until we've validated token/state
  const [loading, setLoading] = useState(true);

  // Initialize auth from localStorage token (run once)
  useEffect(() => {
    async function init() {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setUser(null);
          return;
        }

        // Set default header for axios so API calls work immediately
        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        // decode token for claims (username/role etc)
        const payload = decodeJwt(token) || {};

        // priority: if stored user exists prefer stored; else build from token/claims
        let storedUser = null;
        const stored = localStorage.getItem("user");
        if (stored) storedUser = JSON.parse(stored);

        if (storedUser && storedUser.username && storedUser.role) {
          setUser(storedUser);
        } else {
          // derive user from token claims if possible
          const username = payload?.sub || payload?.username || payload?.user || null;
          let role = payload?.role || payload?.roles || payload?.authorities || null;
          if (Array.isArray(role)) role = role[0];
          role = normalizeRole(role);
          if (username || role) {
            const usr = { username, role };
            setUser(usr);
            localStorage.setItem("user", JSON.stringify(usr));
          } else {
            setUser(null);
          }
        }

        // OPTIONAL: validate the token with backend (uncomment if you have an endpoint)
        // await axiosInstance.get("/auth/validate"); // example endpoint
        // if it fails, catch below and clear token
      } catch (error) {
        // token invalid or validation failed -> ensure clean state
        console.warn("Auth initialization failed:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        delete axiosInstance.defaults.headers.common["Authorization"];
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      if (!username || !password) {
        throw new Error("Username and password are required");
      }
      const res = await axiosInstance.post("/auth/login", { username, password });
      const token = res?.data?.token || null;
      if (!token) throw new Error("No token returned from login");

      localStorage.setItem("token", token);
      axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      // derive role: prefer explicit role in payload or response
      let role = res?.data?.role || null;
      if (!role) {
        const payload = decodeJwt(token) || {};
        if (payload.role) role = payload.role;
        else if (payload.roles) role = Array.isArray(payload.roles) ? payload.roles[0] : payload.roles;
        else if (payload.authorities) role = Array.isArray(payload.authorities) ? payload.authorities[0] : payload.authorities;
      }
      role = normalizeRole(role);

      const usr = { username: res?.data?.username || username, role };
      setUser(usr);
      localStorage.setItem("user", JSON.stringify(usr));
      return usr;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    delete axiosInstance.defaults.headers.common["Authorization"];
  };

  const updateUser = (updatedUserData) => {
    const newUser = { ...user, ...updatedUserData };
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const isAuthenticated = () => !!user;

  return (
    <AuthContext.Provider value={{ login, logout, updateUser, isAuthenticated, user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
