
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";

// Candidate Pages
import CandidateDashboard from "../features/candidate/CandidateDashboard";
import CandidateProfile from "../features/candidate/CandidateProfile";
import JobSearch from "../features/candidate/JobSearch";
import JobDetails from "../features/candidate/JobDetails";
import JobRecommendations from "../features/candidate/JobRecommendations";
import MyApplications from "../features/candidate/MyApplications";
import SavedJobs from "../features/candidate/SavedJobs";
import ResumeUpload from "../features/candidate/ResumeUpload";
import InterviewStatus from "../features/candidate/InterviewStatus";

// Recruiter Pages
import RecruiterDashboard from "../features/recruiter/RecruiterDashboard";

function AppRoutes() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Candidate Dashboard */}
      <Route
        path="/candidate/dashboard"
        element={<CandidateDashboard />}
      />

      {/* Candidate Profile */}
      <Route
        path="/candidate/profile"
        element={<CandidateProfile />}
      />

      {/* Job Search */}
      <Route
        path="/candidate/jobs"
        element={<JobSearch />}
      />

      {/* Job Details */}
      <Route
        path="/candidate/job-details"
        element={<JobDetails />}
      />

      {/* AI Job Recommendations */}
      <Route
        path="/candidate/recommendations"
        element={<JobRecommendations />}
      />

      {/* My Applications */}
      <Route
        path="/candidate/applications"
        element={<MyApplications />}
      />

      {/* Saved Jobs */}
      <Route
        path="/candidate/saved-jobs"
        element={<SavedJobs />}
      />

      {/* Resume Upload */}
      <Route
        path="/candidate/resume"
        element={<ResumeUpload />}
      />

      {/* Interview Status */}
      <Route
        path="/candidate/interviews"
        element={<InterviewStatus />}
      />

      {/* Recruiter */}
      <Route
        path="/recruiter/dashboard"
        element={<RecruiterDashboard />}
      />

      {/* Default Route */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default AppRoutes;
