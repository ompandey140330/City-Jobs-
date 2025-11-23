import React, { useState } from "react";
import "./Coursesone.css";

const ActivePart = () => {

  const [openDays, setOpenDays] = useState([]);
  const [showVideo, setShowVideo] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null); // NEW

  const toggleDay = (day) => {
    if (openDays.includes(day)) {
      setOpenDays(openDays.filter(d => d !== day));
    } else {
      setOpenDays([...openDays, day]);
    }
  };

  const topics = [
    "Course Description",
    "JSM Prossec",
    "UI/UX Design"
  ];

  return (
    <div>

      {/* ---------- TOP HEADING ---------- */}
      <div className="header-wrapper">
        <h2 className="sidebar-title">Active Courses</h2>
        <hr className="title-line" />
      </div>

      {/* ---------- MAIN BOX ---------- */}
      <div className="activepart-page">

        {/* LEFT SIDEBAR */}
        <div className="activepart-sidebar">

          <div className="time-row">
            <p>Total Time :</p>
            <p className="time-value">18h 20m</p>
          </div>

          <div className="progress-wrapper">
            <div className="progress-bar2">
              <div className="progress-fill2" style={{ width: "45%" }}>
                45%
              </div>
            </div>
          </div>

          <div className="time-row">
            <p>Completed Time :</p>
            <p className="time-value">08h 20m</p>
          </div>

          <h3 className="ap-discussion-title">Course Discussion</h3>

          {/* ========= DAY ITEMS ========= */}
          {[1, 2, 3, 4, 5].map((day) => (
            <div className="ap-day-box" key={day}>
              <h4
                className="day-heading"
                onClick={() => toggleDay(day)}
              >
                Day-{day}
                <span className={`arrow ${openDays.includes(day) ? "rotate" : ""}`}>
                  ▸
                </span>
              </h4>

              <ul
                className={`day-content ${openDays.includes(day) ? "open" : ""}`}
              >
                {topics.map((topic) => (
                  <li
                    key={topic}
                    className="topic-item"
                  onClick={() => {
                   setShowVideo(false);   // 👉 JAB TOPIC CLICK HO VIDEO CLOSE KARO
                   setSelectedTopic({
                   day: day,
                   title: topic,
                   thumbnail: "course.jpg"
                  });
                 }}

                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* ---------- RIGHT CONTENT ---------- */}
        <div className="activepart-content">

          {/* If Video Clicked */}
          {showVideo ? (
            <video width="650" controls autoPlay className="ap-video">
              <source src="/videos/day1.mp4" type="video/mp4" />
            </video>
          ) : (
            <>
              {/* SHOW SELECTED TOPIC THUMBNAIL */}
              {selectedTopic ? (
                <>
                  <img
                    src={selectedTopic.thumbnail}
                    alt="thumb"
                    className="ap-banner"
                  />

                  <div className="ap-right-text">
                    <h2>Day-{selectedTopic.day}</h2>
                    <p>({selectedTopic.title})</p>

                    <button
                      className="ap-view-btn"
                      onClick={() => setShowVideo(true)}
                    >
                      👁 View recording
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* DEFAULT VIEW */}
                  <img src="course.jpg" alt="Course Banner" className="ap-banner" />
                  <div className="ap-right-text">
                    <h2>Select any topic</h2>
                    <p>(UI/UX Training)</p>
                  </div>
                </>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default ActivePart;
