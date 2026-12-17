import { useEffect, useState } from "react";
import "./App.css";
import Register from "./Register";
import Login from "./Login";
import Sidebar from "./Sidebar";

function App() {
  // =========================
  // LOGIN / REGISTER
  // =========================
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  // =========================
  // USER
  // =========================
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");

      if (!savedUser || savedUser === "undefined") {
        return null;
      }

      return JSON.parse(savedUser);
    } catch (error) {
      localStorage.removeItem("user");
      return null;
    }
  });

  // =========================
  // ACTIVE PAGE
  // =========================
  const [activePage, setActivePage] = useState("dashboard");

  // =========================
  // APPLICATIONS
  // =========================
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // =========================
  // SEARCH / FILTER
  // =========================
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // =========================
  // PROFILE
  // =========================
  const [editProfile, setEditProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  // =========================
  // NOTIFICATIONS
  // =========================
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem("notificationsEnabled");

      return saved === null ? true : JSON.parse(saved);
    } catch {
      return true;
    }
  });

  // =========================
  // THEME
  // =========================
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // =========================
  // AI JOB ANALYZER
  // =========================
  const [aiCompany, setAiCompany] = useState("");
  const [aiRole, setAiRole] = useState("");
  const [aiSkills, setAiSkills] = useState("");
  const [aiDescription, setAiDescription] = useState("");
  const [aiResult, setAiResult] = useState(null);

  // =========================
  // SAVED AI ANALYSES
  // =========================
  const [savedAnalyses, setSavedAnalyses] = useState(() => {
    try {
      const saved = localStorage.getItem("savedAnalyses");

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // =========================
  // APPLICATION FORM
  // =========================
  const [formData, setFormData] = useState({
    company_name: "",
    job_title: "",
    application_type: "Job",
    application_date: "",
    interview_date: "",
    status: "Applied",
    job_link: "",
    notes: "",
  });

  // =========================
  // APPLY THEME
  // =========================
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // =========================
  // FETCH APPLICATIONS
  // =========================
  const fetchApplications = async () => {
    if (!user?.user_id) {
      setApplications([]);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications?user_id=${user.user_id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch applications"
        );
      }

      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [user]);

  // =========================
  // FORM INPUT
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // RESET FORM
  // =========================
  const resetForm = () => {
    setFormData({
      company_name: "",
      job_title: "",
      application_type: "Job",
      application_date: "",
      interview_date: "",
      status: "Applied",
      job_link: "",
      notes: "",
    });

    setEditingId(null);
  };

  // =========================
  // ADD / UPDATE APPLICATION
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.user_id) {
      alert("Please login first.");
      return;
    }

    try {
      const url = editingId
        ? `http://localhost:5000/api/applications/${editingId}`
        : "http://localhost:5000/api/applications";

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.user_id,
          ...formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (editingId
              ? "Failed to update application"
              : "Failed to add application")
        );
      }

      alert(
        editingId
          ? "Application updated successfully!"
          : "Application added successfully!"
      );

      resetForm();
      setShowForm(false);
      fetchApplications();
    } catch (error) {
      alert(error.message);
    }
  };

  // =========================
  // EDIT APPLICATION
  // =========================
  const handleEdit = (app) => {
    setEditingId(app.id);

    setFormData({
      company_name: app.company_name || "",
      job_title: app.job_title || "",
      application_type: app.application_type || "Job",
      application_date: app.application_date
        ? app.application_date.substring(0, 10)
        : "",
      interview_date: app.interview_date
        ? app.interview_date.substring(0, 10)
        : "",
      status: app.status || "Applied",
      job_link: app.job_link || "",
      notes: app.notes || "",
    });

    setShowForm(true);
    setActivePage("applications");
  };

  // =========================
  // DELETE APPLICATION
  // =========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}?user_id=${user.user_id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete application"
        );
      }

      alert("Application deleted successfully!");
      fetchApplications();
    } catch (error) {
      alert(error.message);
    }
  };

  // =========================
  // FILTER APPLICATIONS
  // =========================
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (app.company_name || "")
        .toLowerCase()
        .includes(search) ||
      (app.job_title || "")
        .toLowerCase()
        .includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // =========================
  // UPCOMING INTERVIEWS
  // =========================
  const upcomingInterviews = applications.filter((app) => {
    if (!app.interview_date) return false;

    const interviewDate = new Date(app.interview_date);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return interviewDate >= today;
  });

  // =========================
  // REMINDERS
  // Interviews within 7 days
  // =========================
  const reminders = applications.filter((app) => {
    if (!app.interview_date) return false;

    const interviewDate = new Date(app.interview_date);
    const today = new Date();

    interviewDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const difference =
      interviewDate.getTime() - today.getTime();

    const days = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    return days >= 0 && days <= 7;
  });

  const reminderCount = reminders.length;

  // =========================
  // DAYS REMAINING
  // =========================
  const getDaysRemaining = (date) => {
    if (!date) return null;

    const interviewDate = new Date(date);
    const today = new Date();

    interviewDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const difference =
      interviewDate.getTime() - today.getTime();

    const days = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    if (days < 0) {
      return "Interview completed";
    }

    if (days === 0) {
      return "Interview is today!";
    }

    if (days === 1) {
      return "Tomorrow";
    }

    return `${days} days remaining`;
  };

  // =========================
  // INTERVIEW STATUS
  // =========================
  const getInterviewStatus = (date) => {
    if (!date) {
      return {
        text: "Not Scheduled",
        className: "not-scheduled",
      };
    }

    const interviewDate = new Date(date);
    const today = new Date();

    interviewDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (interviewDate > today) {
      return {
        text: "Upcoming",
        className: "upcoming",
      };
    }

    if (
      interviewDate.getTime() ===
      today.getTime()
    ) {
      return {
        text: "Today",
        className: "today",
      };
    }

    return {
      text: "Completed / Past",
      className: "past",
    };
  };

  // =========================
  // ANALYTICS
  // =========================
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const successRate =
    totalApplications === 0
      ? 0
      : Math.round(
          (selectedCount / totalApplications) * 100
        );

  // =========================
  // PROFILE UPDATE
  // =========================
  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    const newName = profileName.trim();

    if (!newName) {
      alert("Please enter your name");
      return;
    }

    try {
      setProfileLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${user.user_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: newName,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update profile"
        );
      }

      const updatedUser = {
        ...user,
        name: data.user?.name || newName,
      };

      setUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setProfileName(updatedUser.name);
      setEditProfile(false);

      alert("Profile updated successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  // =========================
  // AI JOB ANALYZER
  // =========================
  const analyzeJob = () => {
    if (!aiRole.trim()) {
      alert("Please enter the job role.");
      return;
    }

    if (!aiSkills.trim()) {
      alert("Please enter your skills.");
      return;
    }

    if (!aiDescription.trim()) {
      alert("Please enter the job description.");
      return;
    }

    const jobText = aiDescription.toLowerCase();

    const studentSkills = aiSkills
      .toLowerCase()
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    const skills = [
      "java",
      "python",
      "javascript",
      "react",
      "node.js",
      "node",
      "express",
      "sql",
      "mysql",
      "mongodb",
      "html",
      "css",
      "git",
      "github",
      "data structures",
      "dsa",
      "communication",
      "problem solving",
      "cloud",
      "aws",
      "flutter",
      "dart",
      "firebase",
      "machine learning",
      "data science",
      "excel",
      "power bi",
      "figma",
    ];

    const requiredSkills = skills.filter((skill) =>
      jobText.includes(skill)
    );

    const matchingSkills = requiredSkills.filter(
      (skill) =>
        studentSkills.some(
          (studentSkill) =>
            studentSkill.includes(skill) ||
            skill.includes(studentSkill)
        )
    );

    const missingSkills = requiredSkills.filter(
      (skill) => !matchingSkills.includes(skill)
    );

    const score =
      requiredSkills.length === 0
        ? 0
        : Math.round(
            (matchingSkills.length /
              requiredSkills.length) *
              100
          );

    const recommendations = missingSkills.map(
      (skill) => `Improve your ${skill} skills`
    );

    setAiResult({
      score,
      requiredSkills,
      matchingSkills,
      missingSkills,
      recommendations,
    });
  };

  // =========================
  // SAVE AI ANALYSIS
  // =========================
  const saveAnalysis = () => {
    if (!aiResult) {
      alert("Please analyze a job first.");
      return;
    }

    const newAnalysis = {
      id: Date.now(),
      company: aiCompany || "Unknown Company",
      role: aiRole || "Unknown Role",
      skills: aiSkills,
      description: aiDescription,
      result: aiResult,
      savedAt: new Date().toLocaleString(),
    };

    const updatedAnalyses = [
      ...savedAnalyses,
      newAnalysis,
    ];

    setSavedAnalyses(updatedAnalyses);

    localStorage.setItem(
      "savedAnalyses",
      JSON.stringify(updatedAnalyses)
    );

    alert("AI analysis saved successfully!");
  };

  // =========================
  // DELETE AI ANALYSIS
  // =========================
  const deleteAnalysis = (id) => {
    const updatedAnalyses = savedAnalyses.filter(
      (analysis) => analysis.id !== id
    );

    setSavedAnalyses(updatedAnalyses);

    localStorage.setItem(
      "savedAnalyses",
      JSON.stringify(updatedAnalyses)
    );
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("user");

    setUser(null);
    setApplications([]);
    setActivePage("dashboard");
    setShowForm(false);
    setEditingId(null);
    setSearchTerm("");
    setStatusFilter("All");
    setShowLogin(true);
  };

  // =========================
  // REGISTER PAGE
  // =========================
  if (showRegister) {
    return (
      <Register
        onRegisterSuccess={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
        onLoginClick={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
      />
    );
  }

  // =========================
  // LOGIN PAGE
  // =========================
  if (showLogin) {
    return (
      <Login
        onLoginSuccess={(userData) => {
          setUser(userData);
          setShowLogin(false);
        }}
        onRegisterClick={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}
      />
    );
  }

  // =========================
  // MAIN APPLICATION
  // =========================
  if (user) {
    return (
      <div className="app-layout">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          onLogout={handleLogout}
          reminderCount={reminderCount}
        />

        <main className="main-content">

          {/* DASHBOARD */}
          {activePage === "dashboard" && (
            <section className="page">

              <h1>Dashboard</h1>

              <p>
                Welcome back,{" "}
                <strong>{user.name}</strong> 👋
              </p>

              <div className="stats-grid">

                <div className="stat-card">
                  <p>Total Applications</p>
                  <h2>{totalApplications}</h2>
                </div>

                <div className="stat-card">
                  <p>Applied</p>
                  <h2>{appliedCount}</h2>
                </div>

                <div className="stat-card">
                  <p>Interviews</p>
                  <h2>{interviewCount}</h2>
                </div>

                <div className="stat-card">
                  <p>Selected</p>
                  <h2>{selectedCount}</h2>
                </div>

              </div>

            </section>
          )}

          {/* APPLICATIONS */}
          {activePage === "applications" && (
            <section className="page">

              <div className="page-header">

                <div>
                  <h1>Applications</h1>

                  <p>
                    Manage your job and internship applications.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => {
                    resetForm();
                    setShowForm(!showForm);
                  }}
                >
                  + Add Application
                </button>

              </div>

              <div className="search-filter-container">

                <input
                  type="text"
                  placeholder="🔍 Search by company or job role..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="search-input"
                />

                <select
                  className="status-filter"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                >
                  <option value="All">All Status</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

              </div>

              {showForm && (
                <div className="form-card">

                  <h2>
                    {editingId
                      ? "Edit Application"
                      : "Add New Application"}
                  </h2>

                  <form
                    className="application-form"
                    onSubmit={handleSubmit}
                  >

                    <input
                      type="text"
                      name="company_name"
                      placeholder="Company Name"
                      value={formData.company_name}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="text"
                      name="job_title"
                      placeholder="Job Role"
                      value={formData.job_title}
                      onChange={handleChange}
                      required
                    />

                    <select
                      name="application_type"
                      value={formData.application_type}
                      onChange={handleChange}
                    >
                      <option value="Job">Job</option>
                      <option value="Internship">
                        Internship
                      </option>
                    </select>

                    <div className="date-field">
                      <label>Application Date</label>

                      <input
                        type="date"
                        name="application_date"
                        value={formData.application_date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="date-field">
                      <label>Interview Date</label>

                      <input
                        type="date"
                        name="interview_date"
                        value={formData.interview_date}
                        onChange={handleChange}
                      />
                    </div>

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">
                        Interview
                      </option>
                      <option value="Selected">
                        Selected
                      </option>
                      <option value="Rejected">
                        Rejected
                      </option>
                    </select>

                    <input
                      type="url"
                      name="job_link"
                      placeholder="Job Link"
                      value={formData.job_link}
                      onChange={handleChange}
                    />

                    <textarea
                      name="notes"
                      placeholder="Notes"
                      value={formData.notes}
                      onChange={handleChange}
                    />

                    <button
                      type="submit"
                      className="primary-button"
                    >
                      {editingId
                        ? "Update Application"
                        : "Save Application"}
                    </button>

                  </form>

                </div>
              )}

              {filteredApplications.length === 0 ? (
                <p>
                  {searchTerm || statusFilter !== "All"
                    ? "No matching applications found."
                    : "No applications found."}
                </p>
              ) : (
                <table>

                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Job Role</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredApplications.map((app) => (
                      <tr key={app.id}>

                        <td>{app.company_name}</td>

                        <td>{app.job_title}</td>

                        <td>{app.application_type}</td>

                        <td>{app.status}</td>

                        <td>

                          <button
                            onClick={() =>
                              handleEdit(app)
                            }
                          >
                            ✏️ Edit
                          </button>

                          {app.job_link && (
                            <button
                              onClick={() =>
                                window.open(
                                  app.job_link,
                                  "_blank",
                                  "noopener,noreferrer"
                                )
                              }
                            >
                              🔗 View Job
                            </button>
                          )}

                          <button
                            onClick={() =>
                              handleDelete(app.id)
                            }
                          >
                            🗑️ Delete
                          </button>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>
              )}

            </section>
          )}

          {/* INTERVIEWS */}
          {activePage === "interviews" && (
            <section className="page">

              <h1>📅 Interviews</h1>

              {applications.filter(
                (app) => app.status === "Interview"
              ).length === 0 ? (
                <div className="form-card">
                  <p>No interview applications found.</p>
                </div>
              ) : (
                <div className="interviews-grid">

                  {applications
                    .filter(
                      (app) =>
                        app.status === "Interview"
                    )
                    .map((app) => {

                      const interviewStatus =
                        getInterviewStatus(
                          app.interview_date
                        );

                      return (
                        <div
                          className="interview-card"
                          key={app.id}
                        >

                          <div className="interview-card-header">

                            <div>
                              <h2>
                                {app.company_name}
                              </h2>

                              <p>
                                {app.job_title}
                              </p>
                            </div>

                            <span
                              className={`interview-badge ${interviewStatus.className}`}
                            >
                              {interviewStatus.text}
                            </span>

                          </div>

                          <div className="interview-details">

                            <p>
                              📅 Interview Date:{" "}
                              {app.interview_date
                                ? new Date(
                                    app.interview_date
                                  ).toLocaleDateString()
                                : "Not scheduled"}
                            </p>

                            {app.interview_date && (
                              <p className="days-remaining">
                                ⏳{" "}
                                {getDaysRemaining(
                                  app.interview_date
                                )}
                              </p>
                            )}

                          </div>

                          <button
                            className="primary-button"
                            onClick={() =>
                              handleEdit(app)
                            }
                          >
                            ✏️ Edit Interview
                          </button>

                        </div>
                      );
                    })}

                </div>
              )}

            </section>
          )}

          {/* REMINDERS */}
          {activePage === "reminders" && (
            <section className="page">

              <div className="page-header">

                <div>
                  <h1>🔔 Reminders</h1>

                  <p>
                    Interviews scheduled within the next 7 days.
                  </p>
                </div>

              </div>

              {reminders.length === 0 ? (

                <div className="form-card">

                  <h2>🎉 No Upcoming Reminders</h2>

                  <p>
                    You don't have any interviews scheduled
                    within the next 7 days.
                  </p>

                </div>

              ) : (

                <div className="interviews-grid">

                  {reminders.map((app) => (
                    <div
                      className="interview-card"
                      key={app.id}
                    >

                      <div className="interview-card-header">

                        <div>

                          <h2>
                            🔔 {app.company_name}
                          </h2>

                          <p>
                            {app.job_title}
                          </p>

                        </div>

                        <span className="interview-badge upcoming">
                          {getDaysRemaining(
                            app.interview_date
                          )}
                        </span>

                      </div>

                      <div className="interview-details">

                        <p>
                          📅 Interview Date:{" "}
                          {new Date(
                            app.interview_date
                          ).toLocaleDateString()}
                        </p>

                        <p>
                          💼 Application Type:{" "}
                          {app.application_type}
                        </p>

                      </div>

                      <button
                        className="primary-button"
                        onClick={() =>
                          handleEdit(app)
                        }
                      >
                        ✏️ Edit Interview
                      </button>

                    </div>
                  ))}

                </div>
              )}

            </section>
          )}

          {/* ANALYTICS */}
          {activePage === "analytics" && (
            <section className="page">

              <h1>📊 Analytics</h1>

              <div className="stats-grid">

                <div className="stat-card">
                  <p>Total Applications</p>
                  <h2>{totalApplications}</h2>
                </div>

                <div className="stat-card">
                  <p>Applied</p>
                  <h2>{appliedCount}</h2>
                </div>

                <div className="stat-card">
                  <p>Interviews</p>
                  <h2>{interviewCount}</h2>
                </div>

                <div className="stat-card">
                  <p>Selected</p>
                  <h2>{selectedCount}</h2>
                </div>

              </div>

              <div className="analytics-card">

                <h2>Application Status Breakdown</h2>

                {[
                  ["Applied", appliedCount],
                  ["Interview", interviewCount],
                  ["Selected", selectedCount],
                  ["Rejected", rejectedCount],
                ].map(([label, count]) => (

                  <div
                    className="analytics-row"
                    key={label}
                  >

                    <div className="analytics-label">
                      <span>{label}</span>
                      <span>{count}</span>
                    </div>

                    <div className="progress-bar">

                      <div
                        className="progress-fill"
                        style={{
                          width: `${
                            totalApplications
                              ? (count /
                                  totalApplications) *
                                100
                              : 0
                          }%`,
                        }}
                      />

                    </div>

                  </div>
                ))}

              </div>

              <div className="analytics-card success-card">

                <h2>
                  🎯 Application Success Rate
                </h2>

                <div className="success-rate">
                  {successRate}%
                </div>

              </div>

            </section>
          )}

          {/* AI JOB ANALYZER */}
          {activePage === "ai-analyzer" && (
            <section className="page">

              <h1>🤖 AI Job Analyzer</h1>

              <div className="form-card">

                <div className="application-form">

                  <input
                    type="text"
                    placeholder="Company Name"
                    value={aiCompany}
                    onChange={(e) =>
                      setAiCompany(e.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Job Role"
                    value={aiRole}
                    onChange={(e) =>
                      setAiRole(e.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Your Skills: Java, SQL, React"
                    value={aiSkills}
                    onChange={(e) =>
                      setAiSkills(e.target.value)
                    }
                  />

                  <textarea
                    placeholder="Paste job description here..."
                    value={aiDescription}
                    onChange={(e) =>
                      setAiDescription(e.target.value)
                    }
                    rows="10"
                  />

                  <button
                    className="primary-button"
                    onClick={analyzeJob}
                  >
                    🤖 Analyze Job
                  </button>

                </div>

              </div>

              {aiResult && (
                <div className="form-card">

                  <button
                    className="primary-button"
                    onClick={saveAnalysis}
                  >
                    💾 Save Analysis
                  </button>

                  <h2>
                    🎯 Skill Match Score: {aiResult.score}%
                  </h2>

                  <h3>📋 Required Skills</h3>

                  <ul>
                    {aiResult.requiredSkills.map(
                      (skill) => (
                        <li key={skill}>
                          {skill}
                        </li>
                      )
                    )}
                  </ul>

                  <h3>⚠️ Skills to Improve</h3>

                  <ul>
                    {aiResult.missingSkills.map(
                      (skill) => (
                        <li key={skill}>
                          {skill}
                        </li>
                      )
                    )}
                  </ul>

                </div>
              )}

            </section>
          )}

          {/* SAVED AI */}
          {activePage === "saved-ai" && (
            <section className="page">

              <h1>💾 Saved AI Analyses</h1>

              {savedAnalyses.length === 0 ? (

                <div className="form-card">

                  <h2>No Saved Analyses</h2>

                  <p>
                    Analyze and save a job to see it here.
                  </p>

                </div>

              ) : (

                <div className="interviews-grid">

                  {savedAnalyses.map(
                    (analysis) => (
                      <div
                        className="interview-card"
                        key={analysis.id}
                      >

                        <h2>
                          {analysis.company}
                        </h2>

                        <p>
                          {analysis.role}
                        </p>

                        <h3>
                          🎯 {analysis.result.score}% Match
                        </h3>

                        <button
                          className="logout-profile"
                          onClick={() =>
                            deleteAnalysis(
                              analysis.id
                            )
                          }
                        >
                          🗑️ Delete
                        </button>

                      </div>
                    )
                  )}

                </div>
              )}

            </section>
          )}

          {/* PROFILE */}
          {activePage === "profile" && (
            <section className="page">

              <h1>👤 Profile</h1>

              <div className="profile-card">

                <div className="profile-avatar">
                  👤
                </div>

                {!editProfile ? (
                  <>

                    <h2>
                      {user?.name || "User"}
                    </h2>

                    <p>
                      {user?.email}
                    </p>

                    <button
                      className="primary-button"
                      onClick={() => {
                        setProfileName(
                          user?.name || ""
                        );

                        setEditProfile(true);
                      }}
                    >
                      ✏️ Edit Profile
                    </button>

                  </>
                ) : (

                  <form
                    className="profile-form"
                    onSubmit={handleProfileUpdate}
                  >

                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) =>
                        setProfileName(
                          e.target.value
                        )
                      }
                    />

                    <div className="profile-actions">

                      <button
                        type="submit"
                        className="primary-button"
                        disabled={profileLoading}
                      >
                        {profileLoading
                          ? "Saving..."
                          : "💾 Save Changes"}
                      </button>

                      <button
                        type="button"
                        className="cancel-button"
                        onClick={() => {
                          setEditProfile(false);
                        }}
                      >
                        Cancel
                      </button>

                    </div>

                  </form>
                )}

              </div>

            </section>
          )}

          {/* SETTINGS */}
          {activePage === "settings" && (
            <section className="page">

              <h1>⚙️ Settings</h1>

              {/* NOTIFICATIONS */}
              <div className="form-card settings-card">

                <div className="settings-item">

                  <div>
                    <h2>
                      🔔 Interview Notifications
                    </h2>

                    <p>
                      Enable or disable reminder notifications.
                    </p>
                  </div>

                  <label className="switch">

                    <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={(e) => {
                        const value = e.target.checked;

                        setNotificationsEnabled(value);

                        localStorage.setItem(
                          "notificationsEnabled",
                          JSON.stringify(value)
                        );
                      }}
                    />

                    <span className="slider"></span>

                  </label>

                </div>

              </div>

              {/* THEME */}
              <div className="form-card settings-card">

                <h2>🎨 Choose Theme</h2>

                <p>
                  Select the appearance of your website.
                </p>

                <div className="theme-options">

                  <button
                    className={
                      theme === "light"
                        ? "theme-option active-theme"
                        : "theme-option"
                    }
                    onClick={() => setTheme("light")}
                  >
                    ☀️
                    <span>Light</span>
                  </button>

                  <button
                    className={
                      theme === "dark"
                        ? "theme-option active-theme"
                        : "theme-option"
                    }
                    onClick={() => setTheme("dark")}
                  >
                    🌙
                    <span>Dark</span>
                  </button>

                  <button
                    className={
                      theme === "purple"
                        ? "theme-option active-theme"
                        : "theme-option"
                    }
                    onClick={() => setTheme("purple")}
                  >
                    💜
                    <span>Purple</span>
                  </button>

                </div>

              </div>

              {/* ACCOUNT */}
              <div className="form-card settings-card">

                <div className="settings-item">

                  <div>

                    <h2>
                      👤 Account
                    </h2>

                    <p>
                      View and update your profile.
                    </p>

                  </div>

                  <button
                    className="primary-button"
                    onClick={() =>
                      setActivePage("profile")
                    }
                  >
                    Edit Profile
                  </button>

                </div>

              </div>

              {/* LOGOUT */}
              <div className="form-card settings-card">

                <div className="settings-item">

                  <div>

                    <h2>
                      🚪 Logout
                    </h2>

                    <p>
                      Sign out from your InternTrack account.
                    </p>

                  </div>

                  <button
                    className="logout-profile"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>

                </div>

              </div>

            </section>
          )}

        </main>

      </div>
    );
  }

  return null;
}

export default App;