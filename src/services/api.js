// src/services/api.js

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

/* -----------------------------
    Generic Fetch Wrapper
------------------------------ */
async function request(
  path,
  { method = "GET", body = null, token = null, headers = {} } = {}
) {
  const url = `${API_BASE}${path}`;

  const init = {
    method,
    headers: { ...headers },
  };

  if (body) {
    if (body instanceof FormData) {
      init.body = body; // let browser set headers
    } else {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }
  }

  const storedToken = token || localStorage.getItem("token");
  if (storedToken) {
    init.headers["Authorization"] = `Bearer ${storedToken}`;
  }

  const res = await fetch(url, init);
  const text = await res.text();

  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const err = new Error(data?.message || "API Error");
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

/* -----------------------------
    EXPORT: ALL API CALLS
------------------------------ */
export const api = {
  // AUTH
  signup: (payload) => request("/auth/signup", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),

  // USER
  getProfile: () => request("/users/me", { method: "GET" }),
  updateProfile: (payload) =>
    request("/users/me", { method: "PUT", body: payload }),

  // JOBS
  getJobs: () => request("/jobs", { method: "GET" }),
  getJobById: (id) => request(`/jobs/${id}`, { method: "GET" }),
  applyJob: (jobId, payload) =>
    request(`/jobs/${jobId}/apply`, { method: "POST", body: payload }),

  // COURSES
  getAllCourses: () => request("/courses", { method: "GET" }),

  getCourseById: (id) => request(`/courses/${id}`, { method: "GET" }),
};

export default api;
