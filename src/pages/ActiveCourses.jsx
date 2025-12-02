// src/pages/ActiveCourses.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";   // ✅ Correct import
import "./ActiveCourses.css";

// ================= NAVBAR =================
function Navbar() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    const reg = localStorage.getItem("token");
    setIsRegistered(Boolean(reg));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsRegistered(false);
  };

  return (
    <>
      <nav className="navbars">
        <div className="logos">
          <img src="/city.png" alt="City Jobs Logo" />
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Gallery</li>
          <li>About us</li>
          <li>Community</li>
          <li>Franchise</li>
        </ul>

        <div className="nav-actions">
          {!isRegistered ? (
            <>
              <a className="login" onClick={() => setShowLogin(true)}>
                Log in
              </a>
              <Link to="/signin" className="signup">
                Sign in
              </Link>
            </>
          ) : (
            <div className="profile">
              <img
                src="/profile.png"
                alt="profile"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/active-courses")}
              />
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* LOGIN POPUP */}
      {showLogin && (
        <div className="login-overlay" onClick={() => setShowLogin(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bCKCARD">
              <h2>Login</h2>
            </div>
            <input type="text" placeholder="Enter Email or Phone" />
            <input type="password" placeholder="Enter Password" />
            <button className="login-btn">Login</button>
            <button
              className="close-text-btn"
              onClick={() => setShowLogin(false)}
            >
              ✖ Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ================= MAIN ACTIVE COURSES PAGE =================

export default function ActiveCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch courses from backend
  useEffect(() => {
    async function load() {
      try {
        const data = await api.getAllCourses(); // backend se data
        setCourses(data);
      } catch (err) {
        console.error("Failed to load courses:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="courses-page">
      <Navbar />

      {/* PAGE TITLE */}
      <h2 className="page-title">Active Courses</h2>
      <hr className="horixentallines" />

      {/* COURSES GRID */}
      <div className="courses-grid">
        {courses.map((course) => (
          <div
            className="course-card"
            key={course._id}
            onClick={() => navigate(`/active-part/${course._id}`)} // id send to page
            style={{ cursor: "pointer" }}
          >
            <img src={course.thumbnail} alt={course.title} className="course-image" />

            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-time">{course.totalTime}</p>
              <p className="course-desc">{course.shortDesc}</p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
