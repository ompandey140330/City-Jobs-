// src/pages/Coursesone.jsx
import React, { useRef, useState, useEffect } from "react";
import "./Coursesone.css";
import { api } from "../services/api";     // ✅ FIXED IMPORT
import { useParams } from "react-router-dom";

export default function Coursesone() {
  const { id, courseId: altId } = useParams();
  const courseId = id || altId || "1";

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [openDays, setOpenDays] = useState([]);
  const [showVideo, setShowVideo] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef(null);

  // ------------------ FETCH COURSE FROM BACKEND ------------------
  useEffect(() => {
    let mounted = true;
    async function loadCourse() {
      setLoading(true);
      setError(null);

      try {
        const data = await api.getCourseById(courseId);   // ✅ FIXED

        if (!mounted) return;

        setCourse(data);

        const firstDay = data?.days?.[0];
        const firstTopic = firstDay?.topics?.[0];

        if (firstTopic) {
          setSelectedTopic({
            day: firstDay.day,
            title: firstTopic.title,
            thumbnail: firstTopic.thumbnail || "course.jpg",
            video: firstTopic.video || null,
          });
        }
      } catch (err) {
        console.error("Course fetch error:", err);

        if (!mounted) return;

        setError(err.message || "Failed to load course");

        // ------------------ FALLBACK OFFLINE DATA ------------------
        setCourse({
          courseId,
          name: "UI/UX Training (Offline Fallback)",
          totalTime: "18h 20m",
          completedTime: "08h 20m",
          progress: 45,
          days: [
            {
              day: 1,
              topics: [
                { title: "Course Description", thumbnail: "course.jpg", video: "/videos/day1.mp4" },
                { title: "JSM Prossec", thumbnail: "course.jpg", video: "/videos/day1-2.mp4" }
              ],
            },
            {
              day: 2,
              topics: [
                { title: "UI/UX Design", thumbnail: "course.jpg", video: "/videos/day2.mp4" }
              ],
            },
          ],
        });
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCourse();
    return () => (mounted = false);
  }, [courseId]);

  // ------------------ HANDLERS ------------------
  const toggleDay = (day) => {
    setOpenDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const handleTopicClick = (dayObj, topic, closeDrawer = true) => {
    setSelectedTopic({
      day: dayObj.day,
      title: topic.title,
      thumbnail: topic.thumbnail || "course.jpg",
      video: topic.video || null,
    });
    setShowVideo(false);
    if (closeDrawer) setDrawerOpen(false);
  };

  useEffect(() => {
    if (drawerOpen) {
      drawerRef.current?.focus?.();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [drawerOpen]);

  const totalTime = course?.totalTime ?? "—";
  const completedTime = course?.completedTime ?? "—";
  const progress = course?.progress ?? 0;
  const days = Array.isArray(course?.days) ? course.days : [];

  return (
    <div className="coursesone-root">
      {/* MOBILE BUTTON */}
      {!drawerOpen && (
        <div className="mobile-menu-btn" onClick={() => setDrawerOpen(true)}>
          ☰
        </div>
      )}

      {/* ------------------ MOBILE DRAWER ------------------ */}
      <div className={`left-drawer ${drawerOpen ? "open" : ""}`} ref={drawerRef}>
        <div className="drawer-header">
          <h3 className="drawer-title">Course Discussion</h3>
          <button className="drawer-close-btn" onClick={() => setDrawerOpen(false)}>
            ✕
          </button>
        </div>

        {loading ? (
          <p className="drawer-loading">Loading...</p>
        ) : (
          days.map((dayObj) => (
            <div className="ap-day-box" key={dayObj.day}>
              <h4 className="day-heading" onClick={() => toggleDay(dayObj.day)}>
                Day-{dayObj.day}
                <span className={`arrow ${openDays.includes(dayObj.day) ? "rotate" : ""}`}>
                  ▸
                </span>
              </h4>

              <ul className={`day-content ${openDays.includes(dayObj.day) ? "open" : ""}`}>
                {dayObj.topics.map((topic, idx) => (
                  <li
                    key={idx}
                    className="topic-item"
                    onClick={() => handleTopicClick(dayObj, topic)}
                  >
                    {topic.title}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      {drawerOpen && (
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}></div>
      )}

      {/* ------------------ HEADER ------------------ */}
      <div className="header-wrapper">
        <h2 className="sidebar-title">{course?.name || "Active Courses"}</h2>
        <hr className="title-line" />
      </div>

      <div className="activepart-page">
        {/* ------------------ DESKTOP SIDEBAR ------------------ */}
        <div className="activepart-sidebar desktop-only">
          <div className="time-row">
            <p>Total Time :</p>
            <p className="time-value">{totalTime}</p>
          </div>

          <div className="progress-wrapper">
            <div className="progress-bar2">
              <div className="progress-fill2" style={{ width: `${progress}%` }}>
                {progress}%
              </div>
            </div>
          </div>

          <div className="time-row">
            <p>Completed Time :</p>
            <p className="time-value">{completedTime}</p>
          </div>

          <h3 className="ap-discussion-title">Course Discussion</h3>

          {loading ? (
            <p>Loading...</p>
          ) : (
            days.map((dayObj) => (
              <div className="ap-day-box" key={dayObj.day}>
                <h4 className="day-heading" onClick={() => toggleDay(dayObj.day)}>
                  Day-{dayObj.day}
                  <span className={`arrow ${openDays.includes(dayObj.day) ? "rotate" : ""}`}>
                    ▸
                  </span>
                </h4>

                <ul className={`day-content ${openDays.includes(dayObj.day) ? "open" : ""}`}>
                  {dayObj.topics.map((topic, idx) => (
                    <li
                      key={idx}
                      className="topic-item"
                      onClick={() => handleTopicClick(dayObj, topic, false)}
                    >
                      {topic.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* ------------------ RIGHT CONTENT ------------------ */}
        <div className="activepart-content">
          {error && (
            <div className="error-banner">
              ⚠ {error} — Showing Offline Data
            </div>
          )}

          {showVideo ? (
            <video width="650" controls autoPlay className="ap-video">
              <source
                src={selectedTopic?.video || "/videos/day1.mp4"}
                type="video/mp4"
              />
            </video>
          ) : selectedTopic ? (
            <>
              <img
                src={selectedTopic.thumbnail}
                alt="thumb"
                className="ap-banner ap-banner--small"
              />
              <div className="ap-right-text ap-right-text--below">
                <h2>Day-{selectedTopic.day}</h2>
                <p>({selectedTopic.title})</p>
                <button className="ap-view-btn" onClick={() => setShowVideo(true)}>
                  👁 View recording
                </button>
              </div>
            </>
          ) : (
            <>
              <img src="course.jpg" className="ap-banner ap-banner--small" />
              <div className="ap-right-text ap-right-text--below">
                <h2>Select any topic</h2>
                <p>(Course Learning)</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
