import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "./dashboard.css";

function Profile() {
const [profile, setProfile] = useState({
  phone: "",
  college: "",
  skills: "",
  bio: "",
  resume: "",
  avatar: "",
});

  const [resume, setResume] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [activeTab, setActiveTab] = useState("edit");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const fetchProfile = async () => {
    const res = await API.get("/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });

setProfile({
  phone: res.data.user.phone || "",
  college: res.data.user.college || "",
  skills: res.data.user.skills?.join(", ") || "",
  bio: res.data.user.bio || "",
  resume: res.data.user.resume || "",
  avatar: res.data.user.avatar || "",
});
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("phone", profile.phone);
    formData.append("college", profile.college);
    formData.append("skills", profile.skills);
    formData.append("bio", profile.bio);

if (resume) {
  formData.append("resume", resume);
}

if (avatar) {
  formData.append("avatar", avatar);
}
    await API.put("/profile", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Profile updated successfully");
    fetchProfile();
  };

  const toggleTheme = () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const currentTheme = localStorage.getItem("theme") || "dark";

  return (
    <div className="dashboard">
      <Navbar title="Applicant Profile" />

      <section className="hero">
        <h1>Build Your Career Profile 👤</h1>
        <p>Showcase your skills, education, bio, and resume to recruiters.</p>
      </section>

      <div className="profile-layout">
        <div className="profile-card-premium">
<div className="profile-avatar">
  {profile.avatar ? (
    <img
      src={`http://localhost:5000/uploads/${profile.avatar}`}
      alt="Profile"
      className="avatar-image"
    />
  ) : (
    user?.name?.charAt(0) || "U"
  )}
</div>

          <h2>{user?.name}</h2>
          <p className="profile-role">{user?.role || "User"}</p>

          <div className="profile-info-box">
            <p><b>Email:</b> {user?.email}</p>
            <p><b>Phone:</b> {profile.phone || "Not added"}</p>
            <p><b>College:</b> {profile.college || "Not added"}</p>
          </div>

          <div className="profile-skills">
            {(profile.skills || "")
              .split(",")
              .filter((skill) => skill.trim() !== "")
              .map((skill, index) => (
                <span key={index}>{skill.trim()}</span>
              ))}
          </div>

          <p className="profile-bio">
            {profile.bio || "Add a short professional bio to improve your profile."}
          </p>

          {profile.resume ? (
            <a
              href={`http://localhost:5000/uploads/${profile.resume}`}
              target="_blank"
              rel="noreferrer"
              className="resume-download"
            >
              📄 View Resume
            </a>
          ) : (
            <p className="no-resume">❌ Resume not uploaded</p>
          )}

          <div className="profile-menu">
            <button
              className={activeTab === "edit" ? "menu-active" : ""}
              onClick={() => setActiveTab("edit")}
            >
              ✏️ Edit User Details
            </button>

            <button
              className={activeTab === "notifications" ? "menu-active" : ""}
              onClick={() => setActiveTab("notifications")}
            >
              🔔 Notification Management
            </button>

            <button
              className={activeTab === "settings" ? "menu-active" : ""}
              onClick={() => setActiveTab("settings")}
            >
              ⚙️ App Settings
            </button>

            <button
              className={activeTab === "password" ? "menu-active" : ""}
              onClick={() => setActiveTab("password")}
            >
              🔐 Change Password
            </button>

            <button className="logout-menu-btn" onClick={logout}>
              🚪 Logout
            </button>
          </div>
        </div>

        <div>
          {activeTab === "edit" && (
            <form className="job-form premium-job-form" onSubmit={updateProfile}>
              <div className="form-header">
                <div>
                  <h2>✨ Edit User Details</h2>
                  <p>Keep your career information fresh and recruiter-ready.</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    placeholder="9876543210"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>College</label>
                  <input
                    type="text"
                    placeholder="Your College Name"
                    value={profile.college}
                    onChange={(e) =>
                      setProfile({ ...profile, college: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Skills</label>
                <input
                  type="text"
                  placeholder="React, Node, MongoDB"
                  value={profile.skills}
                  onChange={(e) =>
                    setProfile({ ...profile, skills: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Professional Bio</label>
                <textarea
                  placeholder="Write a short bio about your interests, skills, and career goals..."
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                />
              </div>

              <div className="form-group">

                <div className="form-group">
  <label>Profile Picture</label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setAvatar(e.target.files[0])}
  />
</div>
                <label>Upload Resume</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>

              <div className="form-footer">
                <button type="submit" className="publish-btn">
                  🚀 Save Profile
                </button>
              </div>
            </form>
          )}

          {activeTab === "notifications" && (
            <div className="settings-card">
              <h2>🔔 Notification Management</h2>

              <div className="settings-row">
                <div>
                  <h3>Application Updates</h3>
                  <p>Get alerts when your application is selected or rejected.</p>
                </div>

                <button className="theme-toggle-btn">Enabled</button>
              </div>

              <div className="settings-row">
                <div>
                  <h3>Job Alerts</h3>
                  <p>Receive alerts when new jobs are available.</p>
                </div>

                <button className="theme-toggle-btn">Enabled</button>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="settings-card">
              <h2>⚙️ App Settings</h2>

              <div className="settings-row">
                <div>
                  <h3>Theme Mode</h3>
                  <p>Switch between dark and light mode.</p>
                </div>

                <button className="theme-toggle-btn" onClick={toggleTheme}>
                  {currentTheme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}
                </button>
              </div>
            </div>
          )}

          {activeTab === "password" && (
            <div className="settings-card">
              <h2>🔐 Change Password</h2>

              <div className="form-group">
                <label>Current Password</label>
                <input type="password" placeholder="Enter current password" />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input type="password" placeholder="Enter new password" />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" />
              </div>

              <button className="publish-btn">
                Update Password
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;