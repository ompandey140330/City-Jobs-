import React, { useRef, useState, useEffect } from "react";
import "./home.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);        // Login modal
  const [showProfileMenu, setShowProfileMenu] = useState(false); // Profile dropdown
  const navigate = useNavigate();
  const menuRef = useRef(null); // profile dropdown container ref

  // ====== ADDED: registration state + success popup flag ======
  const [isRegistered, setIsRegistered] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Ensure localStorage key exists and read initial state
  useEffect(() => {
    try {
      // If key missing, initialize to "false" so first-time shows login buttons
      if (localStorage.getItem("isRegistered") === null) {
        localStorage.setItem("isRegistered", "false");
      }

      const reg = localStorage.getItem("isRegistered") === "true";
      setIsRegistered(reg);

      const success = localStorage.getItem("showSuccess") === "true";
      if (success) {
        setShowSuccess(true);
        // remove flag after showing once
        setTimeout(() => {
          setShowSuccess(false);
          localStorage.removeItem("showSuccess");
        }, 3000);
      }
    } catch {
      // ignore localStorage errors silently
    }
  }, []);

  // Listen to storage changes (in case another tab updates registration)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "isRegistered") {
        setIsRegistered(e.newValue === "true");
      }
      if (e.key === "showSuccess" && e.newValue === "true") {
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          localStorage.removeItem("showSuccess");
        }, 3000);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Logout handler (resets flag and refreshes UI)
  const handleLogout = () => {
    try {
      localStorage.setItem("isRegistered", "false");
    } catch {
      // ignore storage error
    }
    setIsRegistered(false);
    setShowProfileMenu(false);
    // optionally reload to reset other app state (uncomment if desired)
    // window.location.reload();
  };

  // ✅ Outside click se profile dropdown close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="logo">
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
              <a
                href="#"
                className="login"
                onClick={(e) => {
                  e.preventDefault();
                  setShowProfileMenu(false);
                  setShowLogin(true);
                }}
              >
                Log in
              </a>
              <Link
                to="/signin"
                className="signup"
                onClick={() => setShowProfileMenu(false)}
              >
                Sign in
              </Link>
            </>
          )}

          {isRegistered && (
            <div className="profile-menu-container" ref={menuRef}>
              {/* 👉 Profile Image click → dropdown open */}
              <img
                src="/profile.png"
                alt="profile"
                className="profile-icon"
                onClick={() => setShowProfileMenu((prev) => !prev)}
                style={{ cursor: "pointer" }}
              />

              {/* 👉 Glassmorphism Dropdown */}
              {showProfileMenu && (
                <div className="profile-dropdown glass-dropdown">
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      navigate("/active-courses");
                      setShowProfileMenu(false);
                    }}
                  >
                    Dashboard
                  </button>
                  <button
                    className="dropdown-item"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* ✅ Login Modal */}
      {showLogin && (
        <div className="login-overlay" onClick={() => setShowLogin(false)}>
          <div
            className="login-modal"
            onClick={(e) => e.stopPropagation()} // stop closing on inner click
          >
            <div className="bCKCARD">
              <h2>Login </h2>
            </div>
            <input type="text" placeholder="Enter Email or Phone" />
            <input type="password" placeholder="Enter Password" />
            <button
              className="login-btn"
              onClick={() => {
                // demo login behaviour: set registered true (for local testing only)
                try {
                  localStorage.setItem("isRegistered", "true");
                } catch {
                  // ignore storage error
                }
                setIsRegistered(true);
                setShowLogin(false);
              }}
            >
              Login
            </button>
            <button
              className="close-text-btn"
              onClick={() => setShowLogin(false)}
            >
              ✖ Close
            </button>
          </div>
        </div>
      )}

      {/* ====== ADDED: Success Popup ====== */}
      {showSuccess && (
        <div className="success-popup">
          <div className="popup-box">🎉 Registration Successful!</div>
        </div>
      )}
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <p className="hero-subtitle">Start Your Career Now →</p>
      <h1 className="hero-title">
        Start Your Dream Job <br />
        With <span className="highlight">City Jobs.</span>
        <br />
        Your Success Partner.
      </h1>

      <div className="input-box">
        <div className="input-icon">ΔI</div>
        <input type="email" placeholder="Search Here" />
        <button>✨ Apply Now</button>
      </div>

      {/* 🎥 LEFT SIDE VIDEO DIV */}
      <div className="video-left">
        <video src="/man.mp4" autoPlay loop muted playsInline />
      </div>

      {/* 🎥 RIGHT SIDE VIDEO DIV */}
      <div className="video-right">
        <video src="/women.mp4" autoPlay loop muted playsInline />
      </div>
    </section>
  );
}

function WhyChoose() {
  useEffect(() => {
    // Scroll animation reusable function
    const animateOnScroll = (selector) => {
      const elements = document.querySelectorAll(selector);
      if (!elements.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            } else {
              entry.target.classList.remove("show");
            }
          });
        },
        { threshold: 0.2 }
      );

      elements.forEach((el) => observer.observe(el));
    };

    // Wait a bit so that all DOM elements (especially images) load before observing
    setTimeout(() => {
      animateOnScroll(
        ".title, .subtitle, .stat-box, .work-text, .work-images"
      );
    }, 300);

    // Cleanup on unmount
    return () => {
      const elements = document.querySelectorAll(
        ".title, .subtitle, .stat-box, .work-text, .work-images"
      );
      elements.forEach((el) => el.classList.remove("show"));
    };
  }, []);

  return (
    <section className="whychoose-section" id="why-choose">
      <h2 className="title animate-text">Why Choose Us ?</h2>
      <p className="subtitle animate-text">
        City Jobs is India's Fastest & Most Trusted Platform for Young Job
        Seekers !!!
      </p>

      <div className="stats-container">
        <div className="stat-box">
          <img src="/5year.png" alt="Experience" className="animate-img" />
          <p>
            5 Years
            <br />
            <b>Experience</b>
          </p>
        </div>
        <div className="stat-box">
          <img src="/team.png" alt="Team" className="animate-img" />
          <p>
            150+
            <br />
            <b>Team Members</b>
          </p>
        </div>
        <div className="stat-box">
          <img src="/tech.png" alt="Tech" className="animate-img" />
          <p>
            <b>Updated</b>
            <br />
            Technology
          </p>
        </div>
        <div className="stat-box">
          <img src="/growth.png" alt="Growth" className="animate-img" />
          <p>
            <b>Position</b>
            <br />
            Growth
          </p>
        </div>
        <div className="stat-box">
          <img src="/customer.png" alt="Customer" className="animate-img" />
          <p>
            7000+
            <br />
            <b>Customers</b>
          </p>
        </div>
        <div className="stat-box">
          <img src="/positions.png" alt="Positions" className="animate-img" />
          <p>
            20+
            <br />
            <b>Positions</b>
          </p>
        </div>
      </div>

      <div className="work-container">
        <div className="work-text">
          <h1 className="animate-text">
            Work together,
            <br />
            wherever you work
          </h1>
          <p className="animate-text">
            Whether in-office, remote, or from home — explore different career
            options at City Jobs, from Sales Executive to HR Executive, Team
            Leader, and more.
          </p>
          <a href="#" className="animate-text">
            Learn more →
          </a>
        </div>

        <div className="work-images">
          <img src="/work1.png" alt="Work 1" className="animate-img" />
          <img src="/work2.png" alt="Work 2" className="animate-img delay1" />
          <img src="/work3.png" alt="Work 3" className="animate-img delay2" />
          <div className="circle-stack animate-img delay3">
            <span className="circle yellow"></span>
            <span className="circle blue"></span>
            <span className="circle count">+98</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegistrationSection() {
  useEffect(() => {
    const cards = document.querySelectorAll(".reg-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Jab card visible ho — class add karo
            entry.target.classList.add("visible");
          } else {
            // Jab card viewport se bahar jaye — class hata do
            entry.target.classList.remove("visible");
          }
        });
      },
      {
        threshold: 0.25, // 25% visible hone par trigger
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="registration-section" id="registration">
      <h2 className="title">Registration — Where City Jobs is Registered</h2>
      <p className="subtitle">
        City Jobs is registered and verified at Government, State, and Country
        levels, ensuring full legal compliance.
      </p>

      <div className="registration-cards">
        {/* ----------- Card 1 ----------- */}
        <div className="reg-card">
          <img src="/govt.png" alt="Government" className="govt" />
          <h3>Government Registered</h3>
          <p className="reg-desc">
            Integrated with national employment portals and compliant with
            central labor policies.
          </p>
          <ul className="reg-points">
            <li>Central/State Government Registered</li>
            <li>Data Privacy as per Govt. Guidelines</li>
            <li>Tax / GST Registration Compliant</li>
          </ul>
        </div>

        {/* ----------- Card 2 ----------- */}
        <div className="reg-card">
          <img src="/state.png" alt="State" className="State" />
          <h3>State Registered</h3>
          <p className="reg-desc">
            Recognized under state-level employment departments with verified
            recruitment compliance.
          </p>
          <ul className="reg-points">
            <li>Recognized by State Authorities</li>
            <li>Legal Recruitment Operations</li>
            <li>Verified by Local Employment Boards</li>
          </ul>
        </div>

        {/* ----------- Card 3 ----------- */}
        <div className="reg-card">
          <img src="/country.png" alt="Country" className="country" />
          <h3>Country Registered</h3>
          <p className="reg-desc">
            Authorized at national level, enabling seamless hiring operations
            across all Indian states.
          </p>
          <ul className="reg-points">
            <li>National Authority Verified</li>
            <li>Pan-India Recruitment Rights</li>
            <li>Government & Private Compliance</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: "fa-solid fa-code",
      title: "Technical",
      text: "Development, troubleshooting, and software innovation.",
    },
    {
      icon: "fa-brands fa-instagram",
      title: "Social Media",
      text: "Social media marketing and audience engagement.",
    },
    {
      icon: "fa-solid fa-pen-nib",
      title: "Graphics Designer",
      text: "Creative designs and visual branding.",
    },
    {
      icon: "fa-solid fa-briefcase",
      title: "Management",
      text: "Strategic planning, leadership, and organizational growth.",
    },
    {
      icon: "fa-solid fa-bullhorn",
      title: "Marketing",
      text: "Strategic marketing and brand promotions.",
    },
    {
      icon: "fa-solid fa-phone-volume",
      title: "Tele Sales",
      text: "Outbound sales and customer engagement.",
    },
    {
      icon: "fa-solid fa-id-badge",
      title: "Human Resource",
      text: "Recruitment, training, and company culture.",
    },
    {
      icon: "fa-solid fa-users",
      title: "Team Leader",
      text: "Team coordination and project leadership.",
    },
  ];

  // 🧠 Intersection Observer for scroll animation
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");

    // Assign direction classes (half left, half right)
    cards.forEach((card, index) => {
      if (index % 2 === 0) card.classList.add("left-in");
      else card.classList.add("right-in");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible"); // Show animation
          } else {
            entry.target.classList.remove("visible"); // Reset when scrolled away
          }
        });
      },
      { threshold: 0.2 } // 20% visible hone par trigger
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section" id="services">
      <h2 className="title">Services (Departments)</h2>
      <p className="subtitle">
        Our departments work together to connect people and create opportunities
        across technical, creative, and professional fields.
      </p>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon-circle">
              <i className={service.icon}></i>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <button className="view-btn">View</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ClientsSection() {
  useEffect(() => {
    const animateOnScroll = (selector) => {
      const elements = document.querySelectorAll(selector);
      if (!elements.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            } else {
              entry.target.classList.remove("show");
            }
          });
        },
        { threshold: 0.3 }
      );

      elements.forEach((el) => observer.observe(el));
    };

    // animate title, subtitle, and each client card
    setTimeout(() => {
      animateOnScroll(
        ".clients-section .title, .clients-section .subtitle, .client-card"
      );
    }, 300);
  }, []);

  return (
    <section className="clients-section" id="clients">
      <h2 className="title">Clients (HSC, JSM)</h2>
      <p className="subtitle">
        Our partners and clients who collaborate on projects and community
        programs.
      </p>

      <div className="clients-container">
        <div className="client-card">
          <div className="client-tag">HSC</div>
          <img src="/HSC.jpg" alt="HSC" className="client-image" />
          <h3>
            Hindu Shadi Connect <span className="verified">✔</span>
          </h3>
          <ul>
            <li>
              Connects verified Hindu brides and grooms for meaningful matches.
            </li>
            <li>
              Focuses on traditional values with a modern matchmaking approach.
            </li>
          </ul>
          <button>View Info</button>
        </div>

        <div className="client-card">
          <div className="client-tag">JSM</div>
          <img src="/JSM.jpg" alt="JSM" className="client-image" />
          <h3>
            Jain Shadi Milan <span className="verified">✔</span>
          </h3>
          <ul>
            <li>Matrimony-focused client with large community reach.</li>
            <li>Hosts annual matrimonial and networking events.</li>
          </ul>
          <button>View Info</button>
        </div>

        <div className="client-card">
          <div className="client-tag">Community</div>
          <img src="/community.png" alt="Community" className="client-images" />
          <h3>
            Local Agencies <span className="verified">✔</span>
          </h3>
          <ul>
            <li>Partners with NGOs and municipal departments.</li>
            <li>Supports local recruitment and outreach programs.</li>
          </ul>
          <button>View Info</button>
        </div>
      </div>
    </section>
  );
}

function JobsSection() {
  useEffect(() => {
    const cards = document.querySelectorAll(".job-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="jobs-section" id="jobs">
      <h2 className="title">Job Opportunities</h2>
      <p className="subtitle">Explore and apply for the latest job openings.</p>

      <div className="jobs-container">
        <div className="job-card">
          <h3>Frontend Developer</h3>
          <p>
            <b>Company:</b> Tech Solutions Pvt. Ltd.
          </p>
          <p>
            <b>Location:</b> Mumbai
          </p>
          <p>
            <b>Experience:</b> 1-3 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Graphic Designer</h3>
          <p>
            <b>Company:</b> Creative Minds
          </p>
          <p>
            <b>Location:</b> Bangalore
          </p>
          <p>
            <b>Experience:</b> 2+ years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h3>Digital Marketing Executive</h3>
          <p>
            <b>Company:</b> Bright Media
          </p>
          <p>
            <b>Location:</b> Delhi
          </p>
          <p>
            <b>Experience:</b> 1-2 years
          </p>
          <button>Apply Now</button>
        </div>

        <button className="view-more-btn">View More →</button>
      </div>
    </section>
  );
}

/* ---------- TeamSection (kept classes/ids same) ---------- */
function TeamSection() {
  const containerRef = useRef(null);

  // Smooth scroll on button click
  const scrollBy = (direction = "right") => {
    const el = containerRef.current;
    if (!el) return;

    const card = el.querySelector(".team-card");
    const gap = 30; // same as your CSS gap
    const cardWidth = card
      ? card.getBoundingClientRect().width + gap
      : 250 + gap;
    const scrollLeft = direction === "left" ? -cardWidth : cardWidth;

    // Smooth scroll by one card
    el.scrollBy({ left: scrollLeft, behavior: "smooth" });
  };

  return (
    <section className="team-section" id="team">
      <h2 className="title">Meet Our Team</h2>
      <p className="subtitle">
        Meet the people behind our success—dedicated professionals committed to
        connecting talent with opportunity. Our team brings expertise, passion,
        and personalized support to every step of your journey.
      </p>

      <div className="slider-wrapper">
        {/* Left scroll button */}
        <button
          className="slider-btn left"
          aria-label="Previous"
          onClick={() => scrollBy("left")}
        >
          ‹
        </button>

        {/* Scrollable container */}
        <div className="team-container" ref={containerRef}>
          <div className="team-card pink">
            <img src="/team1.png" alt="Sneha Dubey" />
            <h3>Sneha Dubey</h3>
            <h4>Senior HR</h4>
            <p>
              With over a decade of experience in human resource management, I
              bring strategic insight and hands-on expertise to building
              high-performing, people-centric organizations.
            </p>
          </div>

          <div className="team-card blue">
            <img src="/team1.png" alt="Sneha Dubey" />
            <h3>Sneha Dubey</h3>
            <h4>Senior HR</h4>
            <p>
              I specialize in aligning HR strategies with business objectives to
              foster growth, enhance employee engagement, and drive operational
              excellence.
            </p>
          </div>

          <div className="team-card green">
            <img src="/team1.png" alt="Sneha Dubey" />
            <h3>Sneha Dubey</h3>
            <h4>Senior HR</h4>
            <p>
              As a Senior HR professional, my goal is to create innovative
              solutions that improve workforce productivity and workplace
              harmony.
            </p>
          </div>

          <div className="team-card yellow">
            <img src="/team1.png" alt="Sneha Dubey" />
            <h3>Sneha Dubey</h3>
            <h4>Senior HR</h4>
            <p>
              Passionate about empowering people and organizations to achieve
              sustainable success through HR excellence.
            </p>
          </div>

          <div className="team-card mint">
            <img src="/team1.png" alt="Sneha Dubey" />
            <h3>Sneha Dubey</h3>
            <h4>Senior HR</h4>
            <p>
              Combining empathy with expertise, I focus on building strong teams
              and fostering inclusive environments.
            </p>
          </div>

          {/* 4 extra cards */}
          <div className="team-card pink">
            <img src="/team man.jpg" alt="Rahul Jain" />
            <h3>Rahul Jain</h3>
            <h4>Product Lead</h4>
            <p>
              Leads product strategy and cross-functional teams to deliver
              customer-first solutions.
            </p>
          </div>

          <div className="team-card blue">
            <img src="/team1.png" alt="Asha Mehta" />
            <h3>Asha Mehta</h3>
            <h4>Designer</h4>
            <p>
              Crafts intuitive interfaces and visual systems that communicate
              value.
            </p>
          </div>

          <div className="team-card green">
            <img src="/team man.jpg" alt="Mohit Sharma" />
            <h3>Mohit Sharma</h3>
            <h4>Engineering</h4>
            <p>
              Builds scalable backend systems and ensures platform reliability.
            </p>
          </div>

          <div className="team-card yellow">
            <img src="/team1.png" alt="Priya Kapoor" />
            <h3>Priya Kapoor</h3>
            <h4>Marketing</h4>
            <p>
              Drives growth through creative campaigns, partnerships, and
              analytics.
            </p>
          </div>
        </div>

        {/* Right scroll button */}
        <button
          className="slider-btn right"
          aria-label="Next"
          onClick={() => scrollBy("right")}
        >
          ›
        </button>
      </div>
    </section>
  );
}

function TrainingSection() {
  return (
    <section className="training-section" id="training">
      <div className="training-content">
        <img src="/reg.png" alt="Training" className="training-image" />
        <img src="cloud.png" alt="Cloud" className="cloud" />
        <img src="cloud.png" alt="Cloud" className="cloud" />
        <img src="cloud.png" alt="Cloud" className="clouds" />
        <img src="cloud.png" alt="Cloud" className="cloudss" />
        <div className="training-overlay">
          <p className="training-text">
            Increase your skills through <br /> our Training Program
          </p>
          <button className="training-btn">Register Now</button>
        </div>
      </div>
    </section>
  );
}

function FounderSection() {
  useEffect(() => {
    const elements = document.querySelectorAll(".founder-animate");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
          else entry.target.classList.remove("show");
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section className="founder-section" id="founder">
      <div className="founder-container">
        <div className="founder-text founder-animate fade-left">
          <h2>Meet Our Founder</h2>
          <p>
            <b>Suyash Jain</b> is the visionary founder of <b>City Jobs</b> —
            the fastest-growing job placement platform proudly rooted in{" "}
            <b>Damoh, Madhya Pradesh</b>. Driven by a passion to bridge the gap
            between <b>talent</b> and <b>opportunity</b>, he started City Jobs
            to empower youth and create employment opportunities.
          </p>
          <p>
            What began as a bold idea in a small town has grown into a
            nationwide movement — connecting thousands of job seekers to
            meaningful careers and shaping India’s workforce for the future.
          </p>
          <p>
            He believes that{" "}
            <b>“Talent should never be limited by geography.”</b> Through City
            Jobs, he continues to prove that great things can rise from humble
            beginnings.
          </p>
        </div>

        <div className="founder-image founder-animate fade-right">
          <div className="image-wrapper">
            <img src="/founder.jpg" alt="Founder" />
            <div className="image-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const images = ["/slide1.jpg", "/slide2.jpg", "/slide3.jpg"]; // change/extend paths as needed

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-header">
        <h2>Gallery Images</h2>
      </div>

      <div className="gallery-slider">
        {/* Prev */}
        <button
          className="nav-btn left"
          onClick={prevSlide}
          aria-label="Previous slide"
          type="button"
        >
          ❮
        </button>

        {/* Track with inline transform controlled by state */}
        <div
          className="gallery-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((src, index) => (
            <div className="gallery-slide" key={index}>
              <img src={src} alt={`Gallery ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* Next */}
        <button
          className="nav-btn right"
          onClick={nextSlide}
          aria-label="Next slide"
          type="button"
        >
          ❯
        </button>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <h2>How people Experience in City jobs</h2>

      <div className="experience-grid">
        <div className="exp-card">
          <img src="/exp1.png" alt="Deepak" />
          <h3>Deepak</h3>
          <p className="username">@deepakraj5241</p>
          <p>
            I was very much happy to work with City Jobs and their environment
            of working which was very good and the team members are supportive
            to do so in our professional skill growth and career growth. Thank
            you so much for giving me a chance.
          </p>
        </div>

        <div className="exp-card">
          <img src="/exp2.jpg" alt="Shruti" />
          <h3>Shruti</h3>
          <p className="username">@shrutipathak3221</p>
          <p>
            I was very much happy to work with City Jobs and their environment
            of working which was very good and the team.
          </p>
        </div>

        <div className="exp-card">
          <img src="/exp1.png" alt="Uttarkash" />
          <h3>Uttarkash</h3>
          <p className="username">@uttarkashjsn5241</p>
          <p>
            I am Uttarkash and I work in City Jobs since the beginning of the
            company. I was very much happy to work with City Jobs and their
            environment of working which was very good and the team members are
            supportive to do so in our professional skill growth and career
            growth. Thank you so much for giving me a chance.
          </p>
        </div>

        <div className="exp-card">
          <img src="/exp4.jpg" alt="Sakshi" />
          <h3>Sakshi</h3>
          <p className="username">@uttarkashjsn5241</p>
          <p>
            I am Sakshi and I work in City Jobs since the beginning of the
            company. The work environment is amazing and the team is very
            supportive in all areas.
          </p>
        </div>

        <div className="exp-card">
          <img src="/exp5.jpg" alt="Shruti" />
          <h3>Shruti</h3>
          <p className="username">@shrutipathak3221</p>
          <p>
            I was very much happy to work with City Jobs and their environment
            of working which was very good and the team.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer-section">
      <h2 className="footer-title">
        Start your dream <br /> Job with City jobs
      </h2>

      <div className="footer-input-box">
        <div className="input-icon">ΔI</div>
        <input type="text" placeholder="Enter your Mobile number" />
        <button>⭐ Apply Now</button>
      </div>

      <div className="footer-main">
        <div className="footer-left">
          <img src="/logo.png" alt="City Jobs Logo" className="footer-logo" />
          <h3 id="AA">City Jobs</h3>
          <h3 id="BB">Address</h3>
          <p className="footer-address">
            Vishisht Building Teen gulli, Infront of Agrawal School,
            <br />
            Damoh, Madhya Pradesh (M.P.) - 470661
          </p>

          <div className="social-links">
            <span>Follow Us:</span>
            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="#">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>Positions</h4>
            <ul>
              <li>Sales Executive</li>
              <li>Team Leader</li>
              <li>Technical Support</li>
              <li>HR Executive</li>
              <li>Marketing Manager</li>
              <li>Manager</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Terms & Condition</h4>
            <ul>
              <li>Fraud Alert</li>
              <li>Trust & Safety</li>
              <li>Franchise</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Privacy Policy</h4>
            <p id="CC">
              Data protection policy we are following through Indian government
              regulation and the resource of the labour laws we are following.
            </p>
          </div>

          <div className="footer-col">
            <h4>About Us</h4>
            <ul>
              <li>Careers</li>
              <li>Employer Home</li>
              <li>Sitemaps</li>
              <li>Credits</li>
            </ul>
          </div>
        </div>
      </div>

      <p className="copyright">©2025 All Rights are Reserved</p>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <WhyChoose />
      <RegistrationSection />
      <ServicesSection />
      <ClientsSection />
      <JobsSection />
      <TeamSection />
      <TrainingSection />
      <FounderSection />
      <GallerySection />
      <ExperienceSection />
      <Footer />
    </div>
  );
}
