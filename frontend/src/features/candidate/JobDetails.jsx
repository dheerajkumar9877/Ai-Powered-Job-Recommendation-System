
import React, { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Clock,
  CalendarDays,
  Building2,
  Bookmark,
  Share2,
  CheckCircle2,
  GraduationCap,
  Users,
  Globe,
  Mail,
  ExternalLink,
  Sparkles,
  Send,
  X,
  FileText,
  BadgeCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const job = {
  id: 1,
  title: "Frontend Developer",
  company: "Google",
  logo: "G",
  location: "Bangalore, India",
  type: "Full Time",
  experience: "1-3 Years",
  salary: "₹6 - ₹12 LPA",
  posted: "2 days ago",
  deadline: "30 December 2026",
  category: "Technology",
  openings: 5,
  applicants: 120,
  match: 95,

  about:
    "Google is looking for a passionate Frontend Developer to join its engineering team. You will build responsive, user-friendly web applications and collaborate with designers and backend developers to deliver excellent digital experiences.",

  responsibilities: [
    "Develop responsive and user-friendly web applications.",
    "Build reusable UI components using React.js.",
    "Work with designers to implement modern interfaces.",
    "Optimize applications for performance and scalability.",
    "Integrate frontend applications with REST APIs.",
    "Write clean, reusable and maintainable code.",
  ],

  requirements: [
    "Bachelor's degree in Computer Science or related field.",
    "Knowledge of HTML, CSS and JavaScript.",
    "Experience with React.js.",
    "Understanding of REST APIs.",
    "Knowledge of Git and version control.",
    "Good problem-solving and communication skills.",
  ],

  skills: [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git",
    "REST API",
  ],

  benefits: [
    "Competitive salary package",
    "Health insurance",
    "Flexible working environment",
    "Learning and development opportunities",
    "Career growth opportunities",
  ],

  companyDescription:
    "Google is a global technology company focused on organizing information and making it universally accessible and useful.",

  website: "https://www.google.com",
};

export default function JobDetails() {
  const navigate = useNavigate();

  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");

  const handleApply = (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    setApplied(true);
    setShowApplyModal(false);
    alert("Application submitted successfully! (Demo only)");
  };

  const handleShare = async () => {
    const shareData = {
      title: job.title,
      text: `${job.title} at ${job.company}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Sharing was cancelled.
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Job link copied!");
      } catch {
        alert("Unable to copy the job link.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-purple-700 font-semibold mb-6 hover:text-purple-900"
        >
          <ArrowLeft size={19} />
          Back to Jobs
        </button>

        {/* Job Header */}
        <div className="bg-white rounded-2xl shadow-sm p-5 md:p-8 mb-6">

          <div className="flex flex-col md:flex-row justify-between gap-6">

            <div className="flex gap-4">

              <div className="w-16 h-16 md:w-20 md:h-20 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl font-bold text-purple-700 shrink-0">
                {job.logo}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
                    {job.title}
                  </h1>
                  <BadgeCheck className="text-blue-500" size={22} />
                </div>

                <p className="text-gray-600 font-medium">
                  {job.company}
                </p>

                <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={15} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={15} />
                    {job.posted}
                  </span>
                </div>
              </div>

            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSaved(!saved)}
                className={`p-3 rounded-xl border ${
                  saved
                    ? "bg-purple-100 border-purple-300 text-purple-700"
                    : "border-gray-200 text-gray-600 hover:bg-purple-50"
                }`}
                title="Save job"
              >
                <Bookmark
                  size={21}
                  fill={saved ? "currentColor" : "none"}
                />
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-purple-50"
                title="Share job"
              >
                <Share2 size={21} />
              </button>
            </div>

          </div>

          {/* Job Tags */}
          <div className="flex flex-wrap gap-3 mt-7">
            <Tag icon={BriefcaseBusiness} text={job.type} />
            <Tag icon={GraduationCap} text={job.experience} />
            <Tag icon={IndianRupee} text={job.salary} />
            <Tag icon={Building2} text={job.category} />
          </div>

          {/* AI Match */}
          <div className="mt-6 bg-purple-50 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-purple-200 p-2 rounded-xl">
                <Sparkles className="text-purple-700" size={22} />
              </div>
              <div>
                <h3 className="font-bold text-purple-900">
                  AI Job Match
                </h3>
                <p className="text-xs text-purple-600">
                  Based on your profile and skills
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-32 bg-purple-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-purple-700 h-full rounded-full"
                  style={{ width: `${job.match}%` }}
                />
              </div>
              <span className="font-bold text-purple-800">
                {job.match}%
              </span>
            </div>
          </div>

          {/* Apply Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <button
              onClick={() => setShowApplyModal(true)}
              disabled={applied}
              className="flex-1 flex justify-center items-center gap-2 bg-purple-700 hover:bg-purple-800 disabled:bg-green-600 text-white py-3.5 rounded-xl font-semibold transition"
            >
              {applied ? (
                <>
                  <CheckCircle2 size={19} />
                  Applied Successfully
                </>
              ) : (
                <>
                  <Send size={18} />
                  Apply Now
                </>
              )}
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className="sm:w-44 border border-purple-200 text-purple-700 hover:bg-purple-50 py-3.5 rounded-xl font-semibold"
            >
              {saved ? "Saved" : "Save Job"}
            </button>
          </div>

        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Left Content */}
          <div className="xl:col-span-2 space-y-6">

            {/* About Job */}
            <Section title="About This Job">
              <p className="text-gray-600 leading-7 text-sm">
                {job.about}
              </p>
            </Section>

            {/* Responsibilities */}
            <Section title="Key Responsibilities">
              <div className="space-y-3">
                {job.responsibilities.map((item, index) => (
                  <Bullet key={index} text={item} />
                ))}
              </div>
            </Section>

            {/* Requirements */}
            <Section title="Job Requirements">
              <div className="space-y-3">
                {job.requirements.map((item, index) => (
                  <Bullet key={index} text={item} />
                ))}
              </div>
            </Section>

            {/* Skills */}
            <Section title="Required Skills">
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Section>

            {/* Benefits */}
            <Section title="Benefits & Perks">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {job.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex gap-2 items-center text-sm text-gray-600"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-green-600 shrink-0"
                    />
                    {benefit}
                  </div>
                ))}
              </div>
            </Section>

            {/* Company */}
            <Section title="About Company">
              <div className="flex gap-3 items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-700">
                  G
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    {job.company}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Technology Company
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-7">
                {job.companyDescription}
              </p>

              <a
                href={job.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-purple-700 font-semibold text-sm"
              >
                Visit Company Website
                <ExternalLink size={15} />
              </a>
            </Section>

          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">

            {/* Job Overview */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-lg text-[#24005A] mb-5">
                Job Overview
              </h2>

              <div className="space-y-5">

                <OverviewItem
                  icon={BriefcaseBusiness}
                  label="Job Type"
                  value={job.type}
                />

                <OverviewItem
                  icon={IndianRupee}
                  label="Salary"
                  value={job.salary}
                />

                <OverviewItem
                  icon={GraduationCap}
                  label="Experience"
                  value={job.experience}
                />

                <OverviewItem
                  icon={MapPin}
                  label="Location"
                  value={job.location}
                />

                <OverviewItem
                  icon={CalendarDays}
                  label="Application Deadline"
                  value={job.deadline}
                />

                <OverviewItem
                  icon={Users}
                  label="Open Positions"
                  value={job.openings}
                />

                <OverviewItem
                  icon={Users}
                  label="Applicants"
                  value={job.applicants}
                />

              </div>
            </div>

            {/* Application Reminder */}
            <div className="bg-gradient-to-br from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 text-white">
              <Sparkles size={28} className="mb-3" />

              <h3 className="font-bold text-lg mb-2">
                Ready to Apply?
              </h3>

              <p className="text-purple-100 text-sm leading-6 mb-5">
                Make sure your profile and resume are updated before applying.
              </p>

              <Link
                to="/candidate/profile"
                className="block text-center bg-white text-purple-700 py-3 rounded-xl font-semibold hover:bg-purple-50"
              >
                Update Profile
              </Link>
            </div>

          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-xl font-bold text-[#24005A]">
                  Apply for Job
                </h2>
                <p className="text-sm text-gray-500">
                  {job.title} at {job.company}
                </p>
              </div>

              <button
                onClick={() => setShowApplyModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleApply} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload Resume (PDF)
                </label>

                <label className="flex items-center gap-3 border-2 border-dashed border-purple-200 bg-purple-50 p-5 rounded-xl cursor-pointer hover:bg-purple-100">
                  <FileText className="text-purple-700" size={28} />

                  <div>
                    <p className="text-sm font-semibold text-purple-800">
                      {resume ? resume.name : "Choose your resume"}
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF file only
                    </p>
                  </div>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file && file.type !== "application/pdf") {
                        alert("Please select a PDF file.");
                        e.target.value = "";
                        return;
                      }

                      setResume(file || null);
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cover Letter (Optional)
                </label>

                <textarea
                  rows="4"
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Write a short introduction about yourself..."
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl font-semibold"
              >
                Submit Application
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

/* Reusable Components */

function Tag({ icon: Icon, text }) {
  return (
    <span className="flex items-center gap-2 bg-purple-50 text-purple-800 px-3 py-2 rounded-lg text-sm font-medium">
      <Icon size={16} />
      {text}
    </span>
  );
}

function Section({ title, children }) {
  return (
    <section className="bg-white rounded-2xl p-5 md:p-6 shadow-sm">
      <h2 className="text-lg font-bold text-[#24005A] mb-5">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullet({ text }) {
  return (
    <div className="flex gap-3 text-sm text-gray-600 leading-6">
      <CheckCircle2
        size={17}
        className="text-purple-600 mt-1 shrink-0"
      />
      <span>{text}</span>
    </div>
  );
}

function OverviewItem({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="p-2 bg-purple-50 text-purple-700 rounded-lg">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-gray-800 mt-1">
          {value}
        </p>
      </div>
    </div>
  );
}
