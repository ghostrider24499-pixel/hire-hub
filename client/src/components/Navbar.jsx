import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./navbar.css";
import NotificationBell from "./NotificationBell";

function Navbar({ title }) {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const token = localStorage.getItem("token");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }

    const fetchProfile = async () => {
      try {
        if (!token) return;

        const res = await API.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile(res.data.user);
      } catch (error) {
        console.log("Navbar profile fetch failed", error);
      }
    };

    fetchProfile();
  }, [token]);

  const goHome = () => {
    if (user?.role === "recruiter") {
      navigate("/recruiter");
    } else {
      navigate("/applicant");
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={goHome}>
        Hire-Hub
      </div>

      <div className="nav-center">
        <span className="page-title-display">
          {title}
        </span>
      </div>

      <div className="nav-actions">
        <button
          className="nav-link-btn"
          onClick={goHome}
        >
          Dashboard
        </button>

        {user?.role === "recruiter" && (
          <button
            className="nav-link-btn"
            onClick={() => navigate("/company")}
          >
            Company
          </button>
        )}

        <NotificationBell />

        <button
          className="profile-avatar-btn"
          onClick={() => navigate("/profile")}
          title="Profile"
        >
          {profile?.avatar ? (
            <img
              src={`http://localhost:5000/uploads/${profile.avatar}`}
              alt="Profile"
              className="navbar-avatar-image"
            />
          ) : (
            user?.name?.charAt(0)?.toUpperCase() || "U"
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;