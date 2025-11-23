import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ActiveCourses.css"; // Courses page ki styling

// =================== HOME.JSX KA FULL NAVBAR ===================
function Navbar() {
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    try {
      const reg = localStorage.getItem("isRegistered") === "true";
      setIsRegistered(reg);
    } catch {
      // intentionally left blank
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isRegistered");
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
          {!isRegistered && (
            <>
              <a className="login" onClick={() => setShowLogin(true)}>
                Log in
              </a>
              <Link to="/signin" className="signup">
                Sign in
              </Link>
            </>
          )}

          {isRegistered && (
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

// =================== COURSES LIST ===================

const courses = [
  {
    title: "UI & UX Designing",
    time: "4 hour",
    description:
      "User-Centered Design, UI/UX Design Basic Interface & Experience Design Designing for Usability Digital Experience Design",
    progress: 65,
    img: "/das-1.png",
  },
  {
    title: "UI & UX Designing",
    time: "4 hour",
    description:
      "User-Centered Design, UI/UX Design Basic Interface & Experience Design Designing for Usability Digital Experience Design",
    progress: 65,
    img: "/das-1.png",
  },
  {
    title: "UI & UX Designing",
    time: "4 hour",
    description:
      "User-Centered Design, UI/UX Design Basic Interface & Experience Design Designing for Usability Digital Experience Design",
    progress: 65,
    img: "/das-1.png",
  },
  {
    title: "UI & UX Designing",
    time: "4 hour",
    description:
      "User-Centered Design, UI/UX Design Basic Interface & Experience Design Designing for Usability Digital Experience Design",
    progress: 65,
    img: "/das-1.png",
  },
];

// =================== MAIN PAGE ===================

export default function ActiveCourses() {
  const navigate = useNavigate(); // 👉 ADD KIYA

  return (
    <div className="courses-page">
      {/* TOP NAVBAR */}
      <Navbar />

      {/* PAGE TITLE */}
      <h2 className="page-title">Active Courses</h2>
      <hr className="horixentallines" />

      {/* COURSES GRID */}
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div
            className="course-card"
            key={index}
            onClick={() => navigate("/active-part")} // 👉 CARD CLICK SE PAGE OPEN
            style={{ cursor: "pointer" }}
          >
            <img src={course.img} alt={course.title} className="course-image" />

            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-time">{course.time}</p>
              <p className="course-desc">{course.description}</p>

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
