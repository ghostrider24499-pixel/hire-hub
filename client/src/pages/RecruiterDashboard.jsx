import { useEffect, useState } from "react";
import API from "../services/api";
import "./dashboard.css";
import Navbar from "../components/Navbar";
import RecruiterAnalytics from "../components/RecruiterAnalytics";

function RecruiterDashboard() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    skills: "",
  });

  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const fetchMyJobs = async () => {
    const res = await API.get("/jobs/my", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setJobs(res.data.jobs);
  };

  const postJob = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/jobs",
        {
          ...job,
          skills: job.skills.split(",").map((s) => s.trim()),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Job posted successfully");

      setJob({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: "",
        skills: "",
      });

      fetchMyJobs();
    } catch (error) {
      alert(error.response?.data?.message || "Job posting failed");
    }
  };

  const viewApplicants = async (jobId) => {
    const res = await API.get(`/applications/job/${jobId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setApplicants(res.data.applications);
  };

  const updateStatus = async (applicationId, status) => {
    try {
      await API.put(
        `/applications/status/${applicationId}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(`Application marked as ${status}`);

      const currentJobId = applicants.find(
        (app) => app._id === applicationId
      )?.job?._id;

      if (currentJobId) {
        viewApplicants(currentJobId);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Status update failed");
    }
  };

  const deleteJob = async (jobId) => {
    try {
      await API.delete(`/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Job deleted");
      fetchMyJobs();
      setApplicants([]);
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const totalJobs = jobs.length;

  const totalApplicants = applicants.length;

  const selectedApplicants = applicants.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejectedApplicants = applicants.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="dashboard">
      <Navbar title="Recruiter Dashboard" />

      <div className="stats-grid">
        <div className="stat-card">
          <span>📋</span>
          <h3>{totalJobs}</h3>
          <p>Total Jobs</p>
        </div>

        <div className="stat-card">
          <span>👥</span>
          <h3>{totalApplicants}</h3>
          <p>Applicants Viewed</p>
        </div>

        <div className="stat-card">
          <span>✅</span>
          <h3>{selectedApplicants}</h3>
          <p>Selected</p>
        </div>

        <div className="stat-card">
          <span>❌</span>
          <h3>{rejectedApplicants}</h3>
          <p>Rejected</p>
        </div>
      </div>

<form className="job-form premium-job-form" onSubmit={postJob}>
  <div className="form-header">
    <div>
      <h2>🚀 Post a New Opportunity</h2>
      <p>Create a professional job listing for applicants.</p>
    </div>
  </div>

  <div className="form-grid">
    <div className="form-group">
      <label>Job Title</label>
      <input
        name="title"
        placeholder="Frontend Developer Intern"
        value={job.title}
        onChange={handleChange}
        required
      />
    </div>

    <div className="form-group">
      <label>Company Name</label>
      <input
        name="company"
        placeholder="Hire-Hub Technologies"
        value={job.company}
        onChange={handleChange}
        required
      />
    </div>

    <div className="form-group">
      <label>Location</label>
      <input
        name="location"
        placeholder="Hyderabad"
        value={job.location}
        onChange={handleChange}
        required
      />
    </div>

    <div className="form-group">
      <label>Salary</label>
      <input
        name="salary"
        placeholder="10000"
        value={job.salary}
        onChange={handleChange}
      />
    </div>
  </div>

  <div className="form-group">
    <label>Job Description</label>
    <textarea
      name="description"
      placeholder="Describe role, responsibilities, and expectations..."
      value={job.description}
      onChange={handleChange}
      required
    />
  </div>

  <div className="form-group">
    <label>Required Skills</label>
    <input
      name="skills"
      placeholder="React, Node, MongoDB"
      value={job.skills}
      onChange={handleChange}
    />
  </div>

  <div className="form-footer">
    <button type="submit" className="publish-btn">
      ✨ Publish Job
    </button>
  </div>
</form>

      <h2 className="section-title">My Posted Jobs</h2>

      <div className="job-grid">
        {jobs.map((item) => (
          <div className="job-card" key={item._id}>
            <div className="job-top">
              <div className="company-logo">{item.company?.charAt(0)}</div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.company}</p>
              </div>
            </div>

            <div className="job-info">
              <p>📍 {item.location}</p>
              <p>💰 ₹{item.salary}</p>
            </div>

            <p className="description">{item.description}</p>

            <div className="skill-tags">
              {item.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            <button onClick={() => viewApplicants(item._id)}>
              View Applicants
            </button>

            <button onClick={() => deleteJob(item._id)}>
              Delete Job
            </button>
          </div>
        ))}
      </div>

<h2 className="section-title">Applicants</h2>

<div className="applicant-grid">
  {applicants.map((app) => (
    <div className="applicant-card" key={app._id}>
      <div className="applicant-header">
        <div className="applicant-avatar">
          {app.applicant?.name?.charAt(0)}
        </div>

        <div>
          <h3>{app.applicant?.name}</h3>
          <p>{app.applicant?.email}</p>
        </div>
      </div>

      <div className="candidate-info">
        <p><b>Applied For:</b> {app.job?.title}</p>

        <p>
          <b>Status:</b>{" "}
          <span className={`status ${app.status.toLowerCase()}`}>
            {app.status}
          </span>
        </p>

        <p>
          <b>Resume:</b>{" "}
          {app.applicant?.resume ? "✅ Uploaded" : "❌ Not Uploaded"}
        </p>
      </div>

      {app.applicant?.resume && (
        <a
          href={`http://localhost:5000/uploads/${app.applicant.resume}`}
          target="_blank"
          rel="noreferrer"
          className="resume-download"
        >
          📄 Download Resume
        </a>
      )}

      <div className="action-row">
<button
  className="select-btn"
  onClick={() => updateStatus(app._id, "Selected")}
>
  ✓ Select Candidate
</button>

<button
  className="reject-btn"
  onClick={() => updateStatus(app._id, "Rejected")}
>
  ✕ Reject Candidate
</button>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}

export default RecruiterDashboard;