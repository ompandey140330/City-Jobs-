// src/pages/SignIn.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignIn.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export default function SignIn() {
  const navigate = useNavigate();

  /* --------- COUNTRY (STEP 1) ---------- */
  const countries = [
    { name: "India", code: "+91", flag: "https://flagsapi.com/IN/flat/32.png" },
    { name: "USA", code: "+1", flag: "https://flagsapi.com/US/flat/32.png" },
    { name: "UK", code: "+44", flag: "https://flagsapi.com/GB/flat/32.png" },
    { name: "Canada", code: "+1", flag: "https://flagsapi.com/CA/flat/32.png" },
  ];
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  /* --------- STEP / ANIMATION ---------- */
  const [step, setStep] = useState(1); // 1..9
  const [animClass, setAnimClass] = useState("");

  const goNext = () => {
    setAnimClass("slide-left");
    setTimeout(() => {
      setStep((s) => s + 1);
      setAnimClass("slide-enter");
      setTimeout(() => setAnimClass(""), 350);
    }, 350);
  };

  const goBack = () => {
    // do not go back from step 1
    if (step === 1) return;
    setAnimClass("slide-right");
    setTimeout(() => {
      setStep((s) => Math.max(1, s - 1));
      setAnimClass("slide-enter");
      setTimeout(() => setAnimClass(""), 350);
    }, 350);
  };

  /* --------- OTP (STEP 1) ---------- */
  const [showOtp, setShowOtp] = useState(false);
  const [timeLeft, setTimeLeft] = useState(55);
  const [otpCode, setOtpCode] = useState(["", "", "", ""]);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");

  useEffect(() => {
    if (!showOtp) return;
    setTimeLeft(55);
    const t = setInterval(() => {
      setTimeLeft((p) => {
        if (p === "Resend") return "Resend";
        if (p <= 1) {
          clearInterval(t);
          return "Resend";
        }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [showOtp]);

  /* --------- PERSONAL (STEP 2) ---------- */
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [marital, setMarital] = useState("");
  const [healthOption, setHealthOption] = useState("");
  const [healthIssue, setHealthIssue] = useState("");

  const [ageOpen, setAgeOpen] = useState(false);
  const [genderOpen, setGenderOpen] = useState(false);
  const [maritalOpen, setMaritalOpen] = useState(false);
  const [healthOpen, setHealthOpen] = useState(false);

  /* --------- RESIDENTIAL (STEP 3) ---------- */
  const [stateName, setStateName] = useState("");
  const [cityName, setCityName] = useState("");
  const [address, setAddress] = useState("");

  const [stateOpen, setStateOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  /* --------- PERSONAL PART-2 (STEP 4) ---------- */
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inRelation, setInRelation] = useState("");
  const [orgName, setOrgName] = useState("");
  const [careerStatus, setCareerStatus] = useState("");

  /* --------- POSITION INFO (STEP 5) ---------- */
  const [lastSalary, setLastSalary] = useState("");
  const [desiredSalary, setDesiredSalary] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [availableDate, setAvailableDate] = useState("");
  const [availableOpen, setAvailableOpen] = useState(false);

  /* --------- STEP 6 — RATE YOUR SKILL ---------- */
  const skillLevels = ["Excellent", "Good", "Basic", "Not Have"];

  const [computerSkill, setComputerSkill] = useState("");
  const [mobileSkill, setMobileSkill] = useState("");
  const [communicationSkill, setCommunicationSkill] = useState("");
  const [socialSkill, setSocialSkill] = useState("");

  const [currentWork, setCurrentWork] = useState("");
  const [extraQuality, setExtraQuality] = useState("");

  /* -------- STEP 7 — EDUCATIONAL INFORMATION -------- */
  const [tenthBoard, setTenthBoard] = useState("");
  const [tenthYear, setTenthYear] = useState("");
  const [tenthPercent, setTenthPercent] = useState("");

  const [twelfthBoard, setTwelfthBoard] = useState("");
  const [twelfthYear, setTwelfthYear] = useState("");
  const [twelfthPercent, setTwelfthPercent] = useState("");

  const [courseName, setCourseName] = useState("");
  const [courseYear, setCourseYear] = useState("");
  const [coursePercent, setCoursePercent] = useState("");

  /* -------- STEP 8 — FAMILY INFORMATION -------- */
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [familyMembers, setFamilyMembers] = useState("");
  const [familyIncome, setFamilyIncome] = useState("");
  const [incomeOpen, setIncomeOpen] = useState(false);

  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyRelation, setEmergencyRelation] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");

  /* -------- STEP 9 — UPLOAD INFORMATION -------- */
  const [profilePic, setProfilePic] = useState(null);
  const [idProof, setIdProof] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [aboutText, setAboutText] = useState("");

  // UI / submit states
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");

  // simple file-change handlers
  const onFileChange = (e, setter) => {
    const f = e.target.files && e.target.files[0];
    if (f) setter(f);
  };

  // helper to show filename
  const fileName = (f) => (f ? f.name : "No file chosen");

  // ------------- OTP API helpers -------------
  async function sendOtp() {
    setOtpError("");
    setOtpLoading(true);
    try {
      const payload = {
        phone: phone.trim(),
        countryCode: selectedCountry.code,
      };
      const res = await fetch(`${API_BASE}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send OTP");
      setShowOtp(true);
    } catch (error) {
      setOtpError(error.message || "Unable to send OTP");
      // ensure OTP UI not visible
      setShowOtp(false);
    } finally {
      setOtpLoading(false);
    }
  }

  async function verifyOtp() {
    setOtpError("");
    setOtpLoading(true);
    try {
      const code = otpCode.join("");
      if (code.length < 4) {
        setOtpError("Enter complete 4-digit code");
        return;
      }
      const payload = {
        phone: phone.trim(),
        countryCode: selectedCountry.code,
        code,
      };
      const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "OTP verification failed");
      // OTP is verified — proceed to next step
      goNext();
    } catch (error) {
      setOtpError(error.message || "Verification failed");
    } finally {
      setOtpLoading(false);
    }
  }

  // Handle OTP input change
  function handleOtpChange(index, value) {
    if (!/^\d?$/.test(value)) return; // only single digit
    setOtpCode((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  }

  // Resend OTP
  function handleResend() {
    if (timeLeft !== "Resend") return;
    setShowOtp(false);
    setTimeout(() => sendOtp(), 300); // small delay
  }

  // Final submit: send form data to /auth/register
  async function handleFinalSubmit() {
    setFormError("");
    setBusy(true);
    try {
      // Basic validation before sending
      if (!fullName.trim()) throw new Error("Full name is required");
      if (!phone.trim()) throw new Error("Phone is required");
      if (!email.trim()) throw new Error("Email is required");

      const form = new FormData();
      form.append("name", fullName.trim());
      form.append("countryCode", selectedCountry.code);
      form.append("phone", phone.trim());
      form.append("altPhone", altPhone.trim());
      form.append("email", email.trim());
      form.append("age", age);
      form.append("gender", gender);
      form.append("marital", marital);
      form.append("healthOption", healthOption);
      form.append("healthIssue", healthIssue);
      form.append("state", stateName);
      form.append("city", cityName);
      form.append("address", address);
      form.append("careerStatus", careerStatus);
      form.append("companyName", companyName);
      form.append("lastSalary", lastSalary);
      form.append("desiredSalary", desiredSalary);
      form.append("availableDate", availableDate);
      form.append("computerSkill", computerSkill);
      form.append("mobileSkill", mobileSkill);
      form.append("communicationSkill", communicationSkill);
      form.append("socialSkill", socialSkill);
      form.append("currentWork", currentWork);
      form.append("extraQuality", extraQuality);
      form.append("tenthBoard", tenthBoard);
      form.append("tenthYear", tenthYear);
      form.append("tenthPercent", tenthPercent);
      form.append("twelfthBoard", twelfthBoard);
      form.append("twelfthYear", twelfthYear);
      form.append("twelfthPercent", twelfthPercent);
      form.append("courseName", courseName);
      form.append("courseYear", courseYear);
      form.append("coursePercent", coursePercent);
      form.append("fatherName", fatherName);
      form.append("motherName", motherName);
      form.append("guardianPhone", guardianPhone);
      form.append("familyMembers", familyMembers);
      form.append("familyIncome", familyIncome);
      form.append("emergencyName", emergencyName);
      form.append("emergencyRelation", emergencyRelation);
      form.append("emergencyPhone", emergencyPhone);
      form.append("about", aboutText);

      if (profilePic) form.append("profilePic", profilePic);
      if (idProof) form.append("idProof", idProof);
      if (resumeFile) form.append("resume", resumeFile);

      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      // success
      try {
        localStorage.setItem("isRegistered", "true");
      } catch {
        // ignore storage errors
      }

      // redirect to home or dashboard
      navigate("/", { replace: true });
    } catch (error) {
      setFormError(error.message || "Submission failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="signin-page">
      <div className="form-container">
        {/* HEADER */}
        <div className={`form-header ${step !== 1 ? "gradient-style" : ""}`}>
          {step !== 1 && (
            <span
              className="back-arrow"
              onClick={goBack}
              role="button"
              tabIndex={0}
              aria-label="Back"
            >
              ←
            </span>
          )}
          <h2>
            {step === 1 && "Sign-Up"}
            {step === 2 && "Personal Information"}
            {step === 3 && "Residential Information"}
            {step === 4 && "Personal Information"}
            {step === 5 && "Position Information"}
            {step === 6 && "Rate Your Skill"}
            {step === 7 && "Educational Information"}
            {step === 8 && "Family Information"}
            {step === 9 && "Upload Information"}
          </h2>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Write your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Enter Mobile Number</label>
              <div className="mobile-input-group">
                <div
                  className="country-code-select"
                  onClick={() => setShowDropdown((s) => !s)}
                  role="button"
                  tabIndex={0}
                >
                  <img src={selectedCountry.flag} width="24" alt="" />
                  <span>{selectedCountry.code}</span>

                  {showDropdown && (
                    <div className="dropdown-box">
                      {countries.map((c) => (
                        <div
                          key={c.code}
                          onClick={() => {
                            setSelectedCountry(c);
                            setShowDropdown(false);
                          }}
                        >
                          <img src={c.flag} width="22" alt="" />
                          <span>
                            {c.name} ({c.code})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter Your Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {!showOtp && (
              <button
                className="action-button"
                onClick={() => {
                  if (!phone.trim()) {
                    setOtpError("Please enter phone number first");
                    return;
                  }
                  sendOtp();
                }}
                disabled={otpLoading}
              >
                {otpLoading ? "Sending..." : "Send OTP"}
              </button>
            )}

            {otpError && <div className="error" style={{ color: "red" }}>{otpError}</div>}

            {showOtp && (
              <div className="otp-animate">
                <div className="otp-inputs">
                  {otpCode.map((digit, i) => (
                    <input
                      key={i}
                      className="otp-input"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                    />
                  ))}
                </div>

                <p className="resend-text">
                  {timeLeft === "Resend" ? (
                    <button type="button" onClick={handleResend} className="link-btn">
                      Resend Code
                    </button>
                  ) : (
                    <>Resend Code in <b>{timeLeft}s</b></>
                  )}
                </p>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="action-button"
                    onClick={verifyOtp}
                    disabled={otpLoading}
                  >
                    {otpLoading ? "Verifying..." : "Submit"}
                  </button>

                  <button
                    className="action-button ghost"
                    onClick={() => {
                      setShowOtp(false);
                      setOtpCode(["", "", "", ""]);
                      setOtpError("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className={`form-body ${animClass}`}>
            {/* Age */}
            <div className="form-group">
              <label>Age</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setAgeOpen((s) => !s)}>
                  {age || "Select Here"}
                </div>
                {ageOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Age</div>
                    {["18","19","20","21","22","23","24","25","26","27","28","29","30","31+"].map((a) => (
                      <div key={a} className="cd-item" onClick={() => { setAge(a); setAgeOpen(false); }}>
                        {a}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Gender */}
            <div className="form-group">
              <label>Gender</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setGenderOpen((s) => !s)}>{gender || "Select Here"}</div>
                {genderOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Gender</div>
                    {["Male","Female","Other"].map((g) => (
                      <div key={g} className="cd-item" onClick={() => { setGender(g); setGenderOpen(false); }}>{g}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Marital */}
            <div className="form-group">
              <label>Marital Status</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setMaritalOpen((s) => !s)}>{marital || "Select Here"}</div>
                {maritalOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Marital Status</div>
                    {["Single","Married","Divorced","Widowed"].map((m) => (
                      <div key={m} className="cd-item" onClick={() => { setMarital(m); setMaritalOpen(false); }}>{m}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Health */}
            <div className="form-group">
              <label>Do You Have Any Medical Health Issues?</label>
              <div className="health-options">
                <label className={`pill ${healthOption === "No" ? "active" : ""}`}>
                  No
                  <input type="radio" name="health" checked={healthOption === "No"} onChange={() => setHealthOption("No")} />
                </label>
                <label className={`pill ${healthOption === "Yes" ? "active" : ""}`}>
                  Yes
                  <input type="radio" name="health" checked={healthOption === "Yes"} onChange={() => setHealthOption("Yes")} />
                </label>
              </div>
            </div>

            {healthOption === "Yes" && (
              <div className="form-group">
                <label>Select Health Issue</label>
                <div className="custom-dropdown">
                  <div className="cd-selected" onClick={() => setHealthOpen((s) => !s)}>{healthIssue || "Select Here"}</div>
                  {healthOpen && (
                    <div className="cd-menu animate-dropdown">
                      <div className="cd-header">Health Issues</div>
                      {["Diabetes","Heart","BP"].map((h) => (
                        <div key={h} className="cd-item" onClick={() => { setHealthIssue(h); setHealthOpen(false); }}>{h}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>State</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setStateOpen((s) => !s)}>{stateName || "Select Here"}</div>
                {stateOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">State</div>
                    {["Madhya Pradesh","Maharashtra","Gujarat","Rajasthan","Delhi"].map((s) => (
                      <div key={s} className="cd-item" onClick={() => { setStateName(s); setStateOpen(false); }}>{s}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>City</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setCityOpen((s) => !s)}>{cityName || "Select Here"}</div>
                {cityOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">City</div>
                    {["Indore","Bhopal","Jabalpur","Ujjain","Gwalior","Pune","Mumbai"].map((c) => (
                      <div key={c} className="cd-item" onClick={() => { setCityName(c); setCityOpen(false); }}>{c}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Full Address</label>
              <input type="text" placeholder="Write Here" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>Phone No.</label>
              <input type="text" placeholder="Enter Here" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Alternate Phone No.</label>
              <input type="text" placeholder="Enter Here" value={altPhone} onChange={(e) => setAltPhone(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Email I’D</label>
              <input type="email" placeholder="Enter Here" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Anyone From The Organization In Your Relations ?</label>
              <div className="health-options">
                <label className={`pill ${inRelation === "No" ? "active" : ""}`}>
                  No
                  <input type="radio" name="relation" checked={inRelation === "No"} onChange={() => setInRelation("No")} />
                </label>
                <label className={`pill ${inRelation === "Yes" ? "active" : ""}`}>
                  Yes
                  <input type="radio" name="relation" checked={inRelation === "Yes"} onChange={() => setInRelation("Yes")} />
                </label>
              </div>
            </div>

            {inRelation === "Yes" && (
              <div className="form-group">
                <label>Organization Name</label>
                <input type="text" placeholder="Write Here" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
              </div>
            )}

            <div className="form-group">
              <label>Are You ?</label>
              <div className="health-options">
                <label className={`pill ${careerStatus === "Fresher" ? "active" : ""}`}>
                  Fresher
                  <input type="radio" name="career" checked={careerStatus === "Fresher"} onChange={() => setCareerStatus("Fresher")} />
                </label>
                <label className={`pill ${careerStatus === "Experienced" ? "active" : ""}`}>
                  Experienced
                  <input type="radio" name="career" checked={careerStatus === "Experienced"} onChange={() => setCareerStatus("Experienced")} />
                </label>
              </div>
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>What Was Your Last Salary?</label>
              <input type="text" placeholder="Enter Here" value={lastSalary} onChange={(e) => setLastSalary(e.target.value)} />
            </div>

            <div className="form-group">
              <label>What Is Your Minimum Desired Pay?</label>
              <input type="text" placeholder="Enter Here" value={desiredSalary} onChange={(e) => setDesiredSalary(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Are You Currently Working Anywhere?</label>
              <input type="text" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>What Is Your Available (Start) Date?</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setAvailableOpen((s) => !s)}>{availableDate || "Select Here"}</div>
                {availableOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Available Date</div>
                    {["Immediately","Within 7 Days","Within 15 Days","Within 30 Days"].map((d) => (
                      <div key={d} className="cd-item" onClick={() => { setAvailableDate(d); setAvailableOpen(false); }}>{d}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>Computer Skill</label>
              <div className="health-options">
                {skillLevels.map((x) => (
                  <label key={x} className={`pill ${computerSkill === x ? "active" : ""}`} onClick={() => setComputerSkill(x)}>
                    {x}
                    <input type="radio" name="computerSkill" checked={computerSkill === x} readOnly />
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Mobile Skill</label>
              <div className="health-options">
                {skillLevels.map((x) => (
                  <label key={x} className={`pill ${mobileSkill === x ? "active" : ""}`} onClick={() => setMobileSkill(x)}>
                    {x}
                    <input type="radio" name="mobileSkill" checked={mobileSkill === x} readOnly />
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Communication Skill</label>
              <div className="health-options">
                {skillLevels.map((x) => (
                  <label key={x} className={`pill ${communicationSkill === x ? "active" : ""}`} onClick={() => setCommunicationSkill(x)}>
                    {x}
                    <input type="radio" name="communicationSkill" checked={communicationSkill === x} readOnly />
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Social Media Knowledge</label>
              <div className="health-options">
                {skillLevels.map((x) => (
                  <label key={x} className={`pill ${socialSkill === x ? "active" : ""}`} onClick={() => setSocialSkill(x)}>
                    {x}
                    <input type="radio" name="socialSkill" checked={socialSkill === x} readOnly />
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Currently What Do You Do?</label>
              <input type="text" placeholder="Write Here" value={currentWork} onChange={(e) => setCurrentWork(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Any Special / Extra Quality?</label>
              <input type="text" placeholder="Write Here" value={extraQuality} onChange={(e) => setExtraQuality(e.target.value)} />
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 7 */}
        {step === 7 && (
          <div className={`form-body ${animClass}`}>
            <h3>10th Standard</h3>
            <div className="form-group">
              <label>Board Type</label>
              <input type="text" placeholder="Write Here" value={tenthBoard} onChange={(e) => setTenthBoard(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Passing Year</label>
              <input type="text" placeholder="Write Here" value={tenthYear} onChange={(e) => setTenthYear(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Percentage</label>
              <input type="text" placeholder="Write Here" value={tenthPercent} onChange={(e) => setTenthPercent(e.target.value)} />
            </div>

            <h3>12th Standard</h3>
            <div className="form-group">
              <label>Board Type</label>
              <input type="text" placeholder="Write Here" value={twelfthBoard} onChange={(e) => setTwelfthBoard(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Passing Year</label>
              <input type="text" placeholder="Write Here" value={twelfthYear} onChange={(e) => setTwelfthYear(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Percentage</label>
              <input type="text" placeholder="Write Here" value={twelfthPercent} onChange={(e) => setTwelfthPercent(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Course Name</label>
              <input type="text" placeholder="Write Here" value={courseName} onChange={(e) => setCourseName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Passing Year</label>
              <input type="text" placeholder="Write Here" value={courseYear} onChange={(e) => setCourseYear(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Percentage</label>
              <input type="text" placeholder="Write Here" value={coursePercent} onChange={(e) => setCoursePercent(e.target.value)} />
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 8 */}
        {step === 8 && (
          <div className={`form-body ${animClass}`}>
            <div className="form-group">
              <label>Father's Name</label>
              <input type="text" placeholder="Write Here" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Mother's Name</label>
              <input type="text" placeholder="Write Here" value={motherName} onChange={(e) => setMotherName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Guardian Phone</label>
              <input type="text" placeholder="Enter Here" value={guardianPhone} onChange={(e) => setGuardianPhone(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Total Family Members</label>
              <input type="number" placeholder="e.g. 4" value={familyMembers} onChange={(e) => setFamilyMembers(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Annual Family Income</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setIncomeOpen((s) => !s)}>{familyIncome || "Select Here"}</div>
                {incomeOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Annual Family Income</div>
                    {[
                      "Below ₹1,00,000",
                      "₹1,00,000 – ₹3,00,000",
                      "₹3,00,000 – ₹6,00,000",
                      "₹6,00,000 – ₹10,00,000",
                      "Above ₹10,00,000",
                    ].map((inc) => (
                      <div key={inc} className="cd-item" onClick={() => { setFamilyIncome(inc); setIncomeOpen(false); }}>{inc}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Emergency Contact Name</label>
              <input type="text" placeholder="Write Here" value={emergencyName} onChange={(e) => setEmergencyName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Relation with Emergency Contact</label>
              <input type="text" placeholder="e.g. Father / Mother / Brother / Friend" value={emergencyRelation} onChange={(e) => setEmergencyRelation(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Emergency Phone</label>
              <input type="text" placeholder="Enter Here" value={emergencyPhone} onChange={(e) => setEmergencyPhone(e.target.value)} />
            </div>

            <button className="action-button" onClick={goNext}>Save & Continue</button>
          </div>
        )}

        {/* STEP 9 */}
        {step === 9 && (
          <div className={`form-body ${animClass}`}>
            <div className="upload-card">
              <label className="upload-box">
                <div className="upload-icon">⬆️</div>
                <div className="upload-title">Upload Your Pic</div>
                <div className="upload-sub">Click Here To Upload Your Profile Photo</div>
                <input type="file" accept="image/*" onChange={(e) => onFileChange(e, setProfilePic)} />
              </label>
              <div className="upload-filename">{fileName(profilePic)}</div>
            </div>

            <div className="upload-card">
              <label className="upload-box">
                <div className="upload-icon">⬆️</div>
                <div className="upload-title">Upload Your ID Proof</div>
                <div className="upload-sub">Click Here To Upload Your Id File</div>
                <input type="file" accept="image/*,application/pdf" onChange={(e) => onFileChange(e, setIdProof)} />
              </label>
              <div className="upload-filename">{fileName(idProof)}</div>
            </div>

            <div className="upload-card">
              <label className="upload-box">
                <div className="upload-icon">⬆️</div>
                <div className="upload-title">Upload Your Resume</div>
                <div className="upload-sub">Click Here To Upload Your Resume File</div>
                <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => onFileChange(e, setResumeFile)} />
              </label>
              <div className="upload-filename">{fileName(resumeFile)}</div>
            </div>

            <div className="form-group">
              <label>Tell Me About Yourself ?</label>
              <textarea placeholder="Write Here ..." value={aboutText} onChange={(e) => setAboutText(e.target.value)} />
            </div>

            {formError && <div className="error" style={{ color: "red" }}>{formError}</div>}

            <button className="action-button" onClick={handleFinalSubmit} disabled={busy}>
              {busy ? "Submitting..." : "Submit & Finish"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
