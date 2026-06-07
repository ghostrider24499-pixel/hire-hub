import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "./dashboard.css";

function CompanyProfile() {
  const [company, setCompany] = useState({
    companyName: "",
    companyWebsite: "",
    industry: "",
    companyDescription: "",
    companyLogo: "",
  });

  const [logo, setLogo] = useState(null);
  const token = localStorage.getItem("token");

  const fetchCompany = async () => {
    try {
      const res = await API.get("/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("COMPANY PROFILE DATA:", res.data.user);

      setCompany({
        companyName: res.data.user.companyName || "",
        companyWebsite: res.data.user.companyWebsite || "",
        industry: res.data.user.industry || "",
        companyDescription: res.data.user.companyDescription || "",
        companyLogo: res.data.user.companyLogo || "",
      });
    } catch (error) {
      console.log("FETCH COMPANY ERROR:", error);
      alert("Failed to load company profile");
    }
  };

  const updateCompany = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("companyName", company.companyName);
      formData.append("companyWebsite", company.companyWebsite);
      formData.append("industry", company.industry);
      formData.append("companyDescription", company.companyDescription);

      if (logo) {
        formData.append("companyLogo", logo);
      }

      const res = await API.put("/profile/company", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("COMPANY UPDATE RESPONSE:", res.data);

      alert("Company profile updated successfully");

      fetchCompany();
    } catch (error) {
      console.log("COMPANY UPDATE ERROR:", error);
      console.log("SERVER ERROR:", error.response?.data);

      alert(error.response?.data?.message || "Company update failed");
    }
  };

  useEffect(() => {
    fetchCompany();
  }, []);

  return (
    <div className="dashboard">
      <Navbar title="Company Profile" />

      <section className="hero">
        <h1>Build Your Company Brand 🏢</h1>
        <p>Add your company details so applicants can trust your job posts.</p>
      </section>

      <div className="company-view-card">
        {company.companyLogo ? (
          <img
            src={`http://localhost:5000/uploads/${company.companyLogo}`}
            alt="Company Logo"
            className="company-preview"
          />
        ) : (
          <div className="company-logo big-logo">
            {company.companyName?.charAt(0) || "C"}
          </div>
        )}

        <h2>{company.companyName || "Company name not added"}</h2>
        <p>{company.industry || "Industry not added"}</p>
        <p>{company.companyWebsite || "Website not added"}</p>
        <p>{company.companyDescription || "Description not added"}</p>
      </div>

      <form className="job-form" onSubmit={updateCompany}>
        <h2>Update Company Details</h2>

        <input
          type="text"
          placeholder="Company Name"
          value={company.companyName}
          onChange={(e) =>
            setCompany({ ...company, companyName: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Company Website"
          value={company.companyWebsite}
          onChange={(e) =>
            setCompany({ ...company, companyWebsite: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Industry"
          value={company.industry}
          onChange={(e) =>
            setCompany({ ...company, industry: e.target.value })
          }
        />

        <textarea
          placeholder="Company Description"
          value={company.companyDescription}
          onChange={(e) =>
            setCompany({
              ...company,
              companyDescription: e.target.value,
            })
          }
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setLogo(e.target.files[0])}
        />

        <button type="submit">Update Company</button>
      </form>
    </div>
  );
}

export default CompanyProfile;