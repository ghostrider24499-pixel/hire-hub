import { useEffect, useState } from "react";
import API from "../services/api";
import "./dashboard.css";
import Navbar from "../components/Navbar";

function ApplicantDashboard() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [applications, setApplications] = useState([]);

  const token = localStorage.getItem("token");

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data.jobs);
  };

  const fetchApplications = async () => {
    const res = await API.get("/applications/my", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setApplications(res.data.applications);
  };

  const applyJob = async (jobId) => {
    try {
      await API.post(
        "/applications/apply",
        { jobId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Applied successfully");
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.message || "Apply failed");
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();
    const companyName = job.postedBy?.companyName || job.company || "";

    const searchMatch =
      job.title.toLowerCase().includes(searchText) ||
      companyName.toLowerCase().includes(searchText) ||
      job.location.toLowerCase().includes(searchText) ||
      job.skills.join(" ").toLowerCase().includes(searchText);

    const locationMatch =
      locationFilter === "" ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase());

    const skillMatch =
      skillFilter === "" ||
      job.skills.join(" ").toLowerCase().includes(skillFilter.toLowerCase());

    return searchMatch && locationMatch && skillMatch;
  });

  return (
    <div className="dashboard">
      <Navbar title="Applicant Dashboard" />

      <section className="hero">
        <div>
          <h1>Find Your Dream Job 🚀</h1>
          <p>Search, apply, and track your job applications from one place.</p>
        </div>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <span>💼</span>
          <h3>{jobs.length}</h3>
          <p>Available Jobs</p>
        </div>

        <div className="stat-card">
          <span>📄</span>
         <h3>{applications.filter((app) => app.job).length}</h3>
          <p>Applications</p>
        </div>

        <div className="stat-card">
          <span>🎉</span>
          <h3>
            {applications.filter((app) => app.job && app.status === "Selected").length}
          </h3>
          <p>Selected</p>
        </div>
      </div>

      <div className="search-panel">
        <input
          type="text"
          placeholder="Search jobs, company, location, skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-row">
          <div className="input-wrapper">
            📍
            <input
              type="text"
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </div>

          <div className="input-wrapper">
            🎯
            <input
              type="text"
              placeholder="Skill"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Available Jobs</h2>
          <p>Explore roles matching your skills and location.</p>
        </div>
      </div>

      <div className="premium-job-list">
        {filteredJobs.map((job) => {
          const companyName = job.postedBy?.companyName || job.company;
          const companyLogo = job.postedBy?.companyLogo;

          return (
            <div className="premium-job-card" key={job._id}>
              <div className="premium-job-top">
                {companyLogo ? (
                  <img
                    src={`http://localhost:5000/uploads/${companyLogo}`}
                    alt="Company Logo"
                    className="job-logo"
                  />
                ) : (
                  <div className="company-logo">
                    {companyName?.charAt(0)}
                  </div>
                )}

                <div className="job-title-block">
                  <h3>{job.title}</h3>
                  <p>{companyName}</p>
                </div>

                <span className="job-type">Full Time</span>
              </div>

              <div className="job-meta-row">
                <span>📍 {job.location}</span>
                <span>💰 ₹{job.salary}</span>
                <span>🧑‍💻 Internship</span>
              </div>

              <p className="job-description-premium">
                {job.description}
              </p>

              <div className="skill-tags">
                {job.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>

              <div className="premium-actions">
                <button className="outline-btn">View Details</button>

                <button
                  className="primary-btn"
                  onClick={() => applyJob(job._id)}
                >
                  🚀 Apply Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-heading">
        <div>
          <h2>My Applications</h2>
          <p>Track your application status in real time.</p>
        </div>
      </div>

      <div className="application-list">
        {applications
  .filter((app) => app.job)
  .map((app) => {
          const companyName =
            app.job?.postedBy?.companyName || app.job?.company;

          return (
            <div className="application-card-premium" key={app._id}>
              <div>
                <h3>{app.job?.title}</h3>
                <p>{companyName}</p>
              </div>

              <span className={`status ${app.status.toLowerCase()}`}>
                {app.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ApplicantDashboard;