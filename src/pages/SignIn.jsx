import React, { useState, useEffect } from "react";
import "./SignIn.css";

export default function SignIn() {
  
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

  useEffect(() => {
    if (!showOtp) return;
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

  /* --------- ✅ STEP 6 — RATE YOUR SKILL ---------- */
  const skillLevels = ["Excellent", "Good", "Basic", "Not Have"];

  const [computerSkill, setComputerSkill] = useState("");
  const [mobileSkill, setMobileSkill] = useState("");
  const [communicationSkill, setCommunicationSkill] = useState("");
  const [socialSkill, setSocialSkill] = useState("");

  const [currentWork, setCurrentWork] = useState("");
  const [extraQuality, setExtraQuality] = useState("");

  /* ✅ -------- STEP 7 — EDUCATIONAL INFORMATION -------- */
  const [tenthBoard, setTenthBoard] = useState("");
  const [tenthYear, setTenthYear] = useState("");
  const [tenthPercent, setTenthPercent] = useState("");

  const [twelfthBoard, setTwelfthBoard] = useState("");
  const [twelfthYear, setTwelfthYear] = useState("");
  const [twelfthPercent, setTwelfthPercent] = useState("");

  const [courseName, setCourseName] = useState("");
  const [courseYear, setCourseYear] = useState("");
  const [coursePercent, setCoursePercent] = useState("");

  /* ✅ -------- STEP 8 — FAMILY INFORMATION -------- */
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [familyMembers, setFamilyMembers] = useState("");
  const [familyIncome, setFamilyIncome] = useState("");
  const [incomeOpen, setIncomeOpen] = useState(false);

  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyRelation, setEmergencyRelation] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");

  /* ✅ -------- STEP 9 — UPLOAD INFORMATION (NEW) -------- */
  const [profilePic, setProfilePic] = useState(null);
  const [idProof, setIdProof] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [aboutText, setAboutText] = useState("");

  // simple file-change handlers
  const onFileChange = (e, setter) => {
    const f = e.target.files && e.target.files[0];
    if (f) setter(f);
  };

  // helper to show filename
  const fileName = (f) => (f ? f.name : "No file chosen");

  // Final submit: set flags and redirect to home with slide animation
  const handleFinalSubmit = () => {
    try {
      localStorage.setItem("isRegistered", "true");
      localStorage.setItem("showSuccess", "true");
    } catch {
      // ignore localStorage errors silently
    }

    // keep the same slide animation used elsewhere before redirect
    setAnimClass("slide-left");
    setTimeout(() => {
      // reset to step 1 visually
      setStep(1);
      setAnimClass("slide-enter");
      setTimeout(() => setAnimClass(""), 350);
      // redirect to home
      window.location.href = "/";
    }, 350);
  };
return (
  <div className="signin-page">
    <div className="form-container">
      {/* HEADER */}
      <div className={`form-header ${step !== 1 ? "gradient-style" : ""}`}>
        {step !== 1 && <span className="back-arrow" onClick={goBack}>←</span>}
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

      {/* ================= STEP 1 ================= */}
      {step === 1 && (
        <div className={`form-body ${animClass}`}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Write your Name" />
          </div>

          <div className="form-group">
            <label>Enter Mobile Number</label>
            <div className="mobile-input-group">
              <div
                className="country-code-select"
                onClick={() => setShowDropdown(!showDropdown)}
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

              <input type="number" placeholder="Enter Your Number" />
            </div>
          </div>

          {!showOtp && (
            <button className="action-button" onClick={() => setShowOtp(true)}>
              Send OTP
            </button>
          )}

          {showOtp && (
            <div className="otp-animate">
              <div className="otp-inputs">
                <input className="otp-input" maxLength="1" />
                <input className="otp-input" maxLength="1" />
                <input className="otp-input" maxLength="1" />
                <input className="otp-input" maxLength="1" />
              </div>

              <p className="resend-text">
                Resend Code in <b>{timeLeft}s</b>
              </p>

              <button className="action-button" onClick={goNext}>
                Submit
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= STEP 2 ================= */}
      {step === 2 && (
        <div className={`form-body ${animClass}`}>
          {/* Age */}
          <div className="form-group">
            <label>Age</label>
            <div className="custom-dropdown">
              <div className="cd-selected" onClick={() => setAgeOpen(!ageOpen)}>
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
              <div className="cd-selected" onClick={() => setGenderOpen(!genderOpen)}>
                {gender || "Select Here"}
              </div>
              {genderOpen && (
                <div className="cd-menu animate-dropdown">
                  <div className="cd-header">Gender</div>
                  {["Male","Female","Other"].map((g) => (
                    <div key={g} className="cd-item" onClick={() => { setGender(g); setGenderOpen(false); }}>
                      {g}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Marital */}
          <div className="form-group">
            <label>Marital Status</label>
            <div className="custom-dropdown">
              <div className="cd-selected" onClick={() => setMaritalOpen(!maritalOpen)}>
                {marital || "Select Here"}
              </div>
              {maritalOpen && (
                <div className="cd-menu animate-dropdown">
                  <div className="cd-header">Marital Status</div>
                  {["Single","Married","Divorced","Widowed"].map((m) => (
                    <div key={m} className="cd-item" onClick={() => { setMarital(m); setMaritalOpen(false); }}>
                      {m}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Health Yes/No */}
          <div className="form-group">
            <label>Do You Have Any Medical Health Issues?</label>
            <div className="health-options">
              <label className={`pill ${healthOption === "No" ? "active" : ""}`}>
                No
                <input type="radio" onChange={() => setHealthOption("No")} />
              </label>
              <label className={`pill ${healthOption === "Yes" ? "active" : ""}`}>
                Yes
                <input type="radio" onChange={() => setHealthOption("Yes")} />
              </label>
            </div>
          </div>

          {/* Health Issue Dropdown */}
          {healthOption === "Yes" && (
            <div className="form-group">
              <label>Select Health Issue</label>
              <div className="custom-dropdown">
                <div className="cd-selected" onClick={() => setHealthOpen(!healthOpen)}>
                  {healthIssue || "Select Here"}
                </div>
                {healthOpen && (
                  <div className="cd-menu animate-dropdown">
                    <div className="cd-header">Health Issues</div>
                    {["Diabetes","Heart","BP"].map((h) => (
                      <div key={h} className="cd-item" onClick={() => { setHealthIssue(h); setHealthOpen(false); }}>
                        {h}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
      )}

      {/* ================= STEP 3 ================= */}
      {step === 3 && (
        <div className={`form-body ${animClass}`}>
          {/* State */}
          <div className="form-group">
            <label>State</label>
            <div className="custom-dropdown">
              <div className="cd-selected" onClick={() => setStateOpen(!stateOpen)}>
                {stateName || "Select Here"}
              </div>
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

          {/* City */}
          <div className="form-group">
            <label>City</label>
            <div className="custom-dropdown">
              <div className="cd-selected" onClick={() => setCityOpen(!cityOpen)}>
                {cityName || "Select Here"}
              </div>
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

          {/* Address */}
          <div className="form-group">
            <label>Full Address</label>
            <input type="text" placeholder="Write Here" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>

          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
      )}

      {/* ================= STEP 4 ================= */}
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
                <input type="radio" onChange={() => setInRelation("No")} />
              </label>
              <label className={`pill ${inRelation === "Yes" ? "active" : ""}`}>
                Yes
                <input type="radio" onChange={() => setInRelation("Yes")} />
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
                <input type="radio" onChange={() => setCareerStatus("Fresher")} />
              </label>
              <label className={`pill ${careerStatus === "Experienced" ? "active" : ""}`}>
                Experienced
                <input type="radio" onChange={() => setCareerStatus("Experienced")} />
              </label>
            </div>
          </div>

          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
      )}

      {/* ================= STEP 5 ================= */}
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
              <div className="cd-selected" onClick={() => setAvailableOpen(!availableOpen)}>{availableDate || "Select Here"}</div>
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

      {/* ================= STEP 6 ================= */}
      {step === 6 && (
        <div className={`form-body ${animClass}`}>
          {/* COMPUTER SKILL */}
          <div className="form-group">
            <label>Computer Skill</label>
            <div className="health-options">
              {skillLevels.map((x) => (
                <label key={x} className={`pill ${computerSkill === x ? "active" : ""}`} onClick={() => setComputerSkill(x)}>
                  {x}
                  <input type="radio" />
                </label>
              ))}
            </div>
          </div>

          {/* MOBILE SKILL */}
          <div className="form-group">
            <label>Mobile Skill</label>
            <div className="health-options">
              {skillLevels.map((x) => (
                <label key={x} className={`pill ${mobileSkill === x ? "active" : ""}`} onClick={() => setMobileSkill(x)}>
                  {x}
                  <input type="radio" />
                </label>
              ))}
            </div>
          </div>

          {/* COMMUNICATION SKILL */}
          <div className="form-group">
            <label>Communication Skill</label>
            <div className="health-options">
              {skillLevels.map((x) => (
                <label key={x} className={`pill ${communicationSkill === x ? "active" : ""}`} onClick={() => setCommunicationSkill(x)}>
                  {x}
                  <input type="radio" />
                </label>
              ))}
            </div>
          </div>

          {/* SOCIAL MEDIA SKILL */}
          <div className="form-group">
            <label>Social Media Knowledge</label>
            <div className="health-options">
              {skillLevels.map((x) => (
                <label key={x} className={`pill ${socialSkill === x ? "active" : ""}`} onClick={() => setSocialSkill(x)}>
                  {x}
                  <input type="radio" />
                </label>
              ))}
            </div>
          </div>

          {/* CURRENT WORK */}
          <div className="form-group">
            <label>Currently What Do You Do?</label>
            <input type="text" placeholder="Write Here" value={currentWork} onChange={(e) => setCurrentWork(e.target.value)} />
          </div>

          {/* EXTRA QUALITY */}
          <div className="form-group">
            <label>Any Special / Extra Quality?</label>
            <input type="text" placeholder="Write Here" value={extraQuality} onChange={(e) => setExtraQuality(e.target.value)} />
          </div>

          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
      )}

      {/* ================= STEP 7 ================= */}
      {step === 7 && (
        <div className={`form-body ${animClass}`}>
          {/* 10TH */}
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

          {/* 12TH */}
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

          {/* COURSE */}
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

          {/* go to Step 8 */}
          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
      )}

      {/* ================= STEP 8 ================= */}
      {step === 8 && (
        <div className={`form-body ${animClass}`}>
          {/* Father Name */}
          <div className="form-group">
            <label>Father's Name</label>
            <input type="text" placeholder="Write Here" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
          </div>

          {/* Mother Name */}
          <div className="form-group">
            <label>Mother's Name</label>
            <input type="text" placeholder="Write Here" value={motherName} onChange={(e) => setMotherName(e.target.value)} />
          </div>

          {/* Guardian Phone */}
          <div className="form-group">
            <label>Guardian Phone</label>
            <input type="text" placeholder="Enter Here" value={guardianPhone} onChange={(e) => setGuardianPhone(e.target.value)} />
          </div>

          {/* Family Members */}
          <div className="form-group">
            <label>Total Family Members</label>
            <input type="number" placeholder="e.g. 4" value={familyMembers} onChange={(e) => setFamilyMembers(e.target.value)} />
          </div>

          {/* Family Income Dropdown */}
          <div className="form-group">
            <label>Annual Family Income</label>
            <div className="custom-dropdown">
              <div className="cd-selected" onClick={() => setIncomeOpen(!incomeOpen)}>{familyIncome || "Select Here"}</div>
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

          {/* Emergency Contact */}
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

          {/* final go to Upload (Step 9) */}
          <button className="action-button" onClick={goNext}>Save & Continue</button>
        </div>
        
      )}


      {/* ================= STEP 9 — UPLOAD INFORMATION (NEW) ================= */}
      {step === 9 && (
        <div className={`form-body ${animClass}`}>
          {/* Upload Profile Pic */}
          <div className="upload-card">
            <label className="upload-box">
              <div className="upload-icon">⬆️</div>
              <div className="upload-title">Upload Your Pic</div>
              <div className="upload-sub">Click Here To Upload Your Id File</div>
              <input type="file" accept="image/*" onChange={(e) => onFileChange(e, setProfilePic)} />
            </label>
            <div className="upload-filename">{fileName(profilePic)}</div>
          </div>

          {/* Upload ID Proof */}
          <div className="upload-card">
            <label className="upload-box">
              <div className="upload-icon">⬆️</div>
              <div className="upload-title">Upload Your ID Proof</div>
              <div className="upload-sub">Click Here To Upload Your Id File</div>
              <input type="file" accept="image/*,application/pdf" onChange={(e) => onFileChange(e, setIdProof)} />
            </label>
            <div className="upload-filename">{fileName(idProof)}</div>
          </div>

          {/* Upload Resume */}
          <div className="upload-card">
            <label className="upload-box">
              <div className="upload-icon">⬆️</div>
              <div className="upload-title">Upload Your Resume</div>
              <div className="upload-sub">Click Here To Upload Your Resume File</div>
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => onFileChange(e, setResumeFile)} />
            </label>
            <div className="upload-filename">{fileName(resumeFile)}</div>
          </div>

          {/* About Yourself */}
          <div className="form-group">
            <label>Tell Me About Yourself ?</label>
            <textarea placeholder="Write Here ..." value={aboutText} onChange={(e) => setAboutText(e.target.value)} />
          </div>

          {/* <-- fixed: call handleFinalSubmit instead of repeating logic inline --> */}
          <button className="action-button" onClick={handleFinalSubmit}>
            Submit & Finish
          </button>
        </div>
        
      )}
       </div>
    </div>
  );
}
