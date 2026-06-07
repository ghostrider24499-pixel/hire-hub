import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import CompanyProfile from "./pages/CompanyProfile";
import RecruiterDashboard from "./pages/RecruiterDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/applicant" element={<ApplicantDashboard />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/company" element={<CompanyProfile />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/company" element={<CompanyProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;