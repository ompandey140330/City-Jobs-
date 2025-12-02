// src/context/AuthProvider.jsx
import React, { useEffect, useState, useMemo } from "react";
import { AuthContext } from "./AuthContext";   // <-- FIXED: context in separate file
import { api } from "../services/api";         // <-- backend calls

/**
 * AuthProvider manages:
 * - token
 * - user
 * - login / signup / logout
 * - loading + initialized
 * (uses localStorage to persist auth)
 */
export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("token") || null;
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // ==========================
  //  🔄 LOAD PROFILE IF TOKEN
  // ==========================
  useEffect(() => {
    let mounted = true;

    async function loadProfile() {
      if (!token) {
        setInitialized(true);
        return;
      }

      setLoading(true);
      try {
        const data = await api.getProfile(token);
        const profile = data?.user || data || null;

        if (!mounted) return;

        setUser(profile);
        localStorage.setItem("user", JSON.stringify(profile));
      } catch (err) {
        console.warn("Auth hydrate failed:", err);

        // Invalid token → logout
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        if (mounted) {
          setLoading(false);
          setInitialized(true);
        }
      }
    }

    loadProfile();
    return () => {
      mounted = false;
    };
  }, [token]);

  // ==========================
  //  🔐 LOGIN
  // ==========================
  async function login(credentials) {
    setLoading(true);
    try {
      const data = await api.login(credentials);

      const t = data.token || data.accessToken;
      if (!t) throw new Error("Token missing from backend.");

      setToken(t);
      localStorage.setItem("token", t);

      // If backend returns user instantly else fetch profile
      const u = data.user || (await api.getProfile(t));
      const profile = u?.user || u || null;

      setUser(profile);
      localStorage.setItem("user", JSON.stringify(profile));

      return { ok: true, user: profile };
    } catch (err) {
      return { ok: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }

  // ==========================
  //  📝 SIGNUP
  // ==========================
  async function signup(payload) {
    setLoading(true);
    try {
      const data = await api.signup(payload);

      const t = data.token || data.accessToken;
      if (t) {
        setToken(t);
        localStorage.setItem("token", t);

        const u = data.user || (await api.getProfile(t));
        const profile = u?.user || u || null;

        setUser(profile);
        localStorage.setItem("user", JSON.stringify(profile));
      }

      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }

  // ==========================
  //  🚪 LOGOUT
  // ==========================
  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  // ==========================
  //  PROVIDER VALUE (memoized)
  // ==========================
  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      initialized,
      isAuthenticated: Boolean(token),
      login,
      signup,
      logout,
    }),
    [user, token, loading, initialized]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
