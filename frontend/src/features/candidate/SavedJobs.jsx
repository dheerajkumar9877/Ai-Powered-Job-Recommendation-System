
import React, { useMemo, useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Bookmark,
  BookmarkCheck,
  Trash2,
  Eye,
  CalendarDays,
  Bell,
  UserRound,
  Sparkles,
  ArrowRight,
  Filter,
  IndianRupee,
  Building2,
  X,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const initialSavedJobs = [
  {
    id: 1,
    company: "Google",
    logo: "G",
    role: "Frontend Developer",
    location: "Bangalore, India",
    salary: "₹6 - ₹12 LPA",
    type: "Full Time",
    experience: "1-3 Years",
    category: "Development",
    savedDate: "12 Dec 2026",
    match: 96,
    description:
      "Build modern and responsive web applications using React, JavaScript and modern frontend technologies.",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "M",
    role: "Software Engineer",
    location: "Hyderabad, India",
    salary: "₹8 - ₹15 LPA",
    type: "Full Time",
    experience: "0-2 Years",
    category: "Development",
    savedDate: "11 Dec 2026",
    match: 93,
    description:
      "Work on scalable software applications, cloud technologies and engineering solutions.",
    skills: ["Java", "Python", "DSA", "SQL"],
  },
  {
    id: 3,
    company: "Amazon",
    logo: "A",
    role: "Full Stack Developer",
    location: "Bangalore, India",
    salary: "₹7 - ₹14 LPA",
    type: "Full Time",
    experience: "1-3 Years",
    category: "Development",
    savedDate: "10 Dec 2026",
    match: 91,
    description:
      "Develop frontend and backend applications using modern web technologies.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    id: 4,
    company: "Adobe",
    logo: "A",
    role: "UI/UX Designer",
    location: "Noida, India",
    salary: "₹5 - ₹10 LPA",
    type: "Full Time",
    experience: "1-2 Years",
    category: "Design",
    savedDate: "08 Dec 2026",
    match: 89,
    description:
      "Create user-friendly digital experiences, wireframes and interactive prototypes.",
    skills: ["Figma", "UI Design", "UX Research"],
  },
  {
    id: 5,
    company: "Infosys",
    logo: "I",
    role: "Python Developer",
    location: "Pune, India",
    salary: "₹4 - ₹8 LPA",
    type: "Full Time",
    experience: "0-2 Years",
    category: "Development",
    savedDate: "07 Dec 2026",
    match: 87,
    description:
      "Develop Python applications, APIs and backend services.",
    skills: ["Python", "Django", "SQL"],
  },
  {
    id: 6,
    company: "TCS",
    logo: "T",
    role: "Data Analyst",
    location: "Chennai, India",
    salary: "₹4 - ₹9 LPA",
    type: "Full Time",
    experience: "0-2 Years",
    category: "Data Science",
    savedDate: "05 Dec 2026",
    match: 85,
    description:
      "Analyze business data and prepare reports using data analysis tools.",
    skills: ["Python", "SQL", "Excel", "Power BI"],
  },
];

const categories = [
  "All Categories",
  "Development",
  "Design",
  "Data Science",
];

export default function SavedJobs() {
  const navigate = useNavigate();

  const [savedJobs, setSavedJobs] = useState(initialSavedJobs);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [sortBy, setSortBy] = useState("match");
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = useMemo(() => {
    let result = savedJobs.filter((job) => {
      const matchesSearch =
        job.role.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        activeCategory === "All Categories" ||
        job.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "match") {
      result.sort((a, b) => b.match - a.match);
    }

    if (sortBy === "company") {
      result.sort((a, b) => a.company.localeCompare(b.company));
    }

    return result;
  }, [savedJobs, search, activeCategory, sortBy]);

  const removeSavedJob = (id) => {
    setSavedJobs((previous) =>
      previous.filter((job) => job.id !== id)
    );

    if (selectedJob?.id === id) {
      setSelectedJob(null);
    }
  };

  const handleApply = (job) => {
    navigate("/candidate/job-details", {
      state: { job },
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
              Saved Jobs
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Keep track of the jobs you are interested in.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button className="relative bg-white p-3 rounded-xl shadow-sm">
              <Bell size={20} className="text-purple-700" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl">
              <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                <UserRound size={19} className="text-purple-700" />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Candidate
                </p>
                <p className="text-xs text-gray-500">
                  Job Seeker
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 md:p-8 text-white mb-8">
          <div className="flex justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-purple-200 text-sm font-semibold mb-3">
                <BookmarkCheck size={17} />
                YOUR CAREER COLLECTION
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Your Favourite Jobs
              </h2>

              <p className="text-sm text-purple-100 max-w-xl leading-6">
                All your bookmarked opportunities in one place.
                Find the right job and take the next step in your career.
              </p>
            </div>

            <Bookmark
              size={75}
              className="hidden md:block text-purple-200 opacity-80"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <StatCard
            title="Saved Jobs"
            value={savedJobs.length}
            icon={Bookmark}
          />

          <StatCard
            title="Categories"
            value={new Set(savedJobs.map((job) => job.category)).size}
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Top Match"
            value={
              savedJobs.length
                ? `${Math.max(...savedJobs.map((job) => job.match))}%`
                : "0%"
            }
            icon={Sparkles}
          />

        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-7">

          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-3.5 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved jobs, companies or skills..."
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm text-gray-600"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm text-gray-600"
            >
              <option value="match">Best Match</option>
              <option value="company">Company Name</option>
            </select>

          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mt-4">
            <Filter size={16} className="text-purple-700" />
            Showing {filteredJobs.length} of {savedJobs.length} saved jobs
          </div>

        </div>

        {/* Job List Header */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#24005A]">
              Your Saved Opportunities
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Review and apply to your favourite jobs.
            </p>
          </div>

          <Link
            to="/candidate/jobs"
            className="hidden sm:flex items-center gap-2 bg-purple-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-purple-800"
          >
            Find More Jobs
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50 hover:shadow-md transition"
            >

              {/* Top */}
              <div className="flex justify-between items-start gap-3">

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-2xl font-bold shrink-0">
                    {job.logo}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-800 text-lg">
                      {job.role}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {job.company}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeSavedJob(job.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                  title="Remove saved job"
                >
                  <Trash2 size={19} />
                </button>

              </div>

              {/* Match */}
              <div className="flex justify-between items-center mt-5">
                <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full font-semibold">
                  {job.category}
                </span>

                <span className="text-sm font-bold text-green-600">
                  {job.match}% Match
                </span>
              </div>

              {/* Job Details */}
              <div className="grid grid-cols-2 gap-4 mt-5">

                <Info
                  icon={MapPin}
                  label={job.location}
                />

                <Info
                  icon={IndianRupee}
                  label={job.salary}
                />

                <Info
                  icon={BriefcaseBusiness}
                  label={job.type}
                />

                <Info
                  icon={Clock}
                  label={job.experience}
                />

              </div>

              {/* Skills */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-gray-500 mb-2">
                  REQUIRED SKILLS
                </p>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-6 mt-4 line-clamp-2">
                {job.description}
              </p>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-t border-gray-100 mt-5 pt-4">

                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <CalendarDays size={14} />
                  Saved on {job.savedDate}
                </p>

                <div className="flex gap-2">

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="flex-1 sm:flex-none px-3 py-2 border border-purple-200 text-purple-700 rounded-lg text-sm font-semibold hover:bg-purple-50"
                  >
                    <span className="flex items-center gap-1">
                      <Eye size={15} />
                      Details
                    </span>
                  </button>

                  <button
                    onClick={() => handleApply(job)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-purple-700 text-white rounded-lg text-sm font-semibold hover:bg-purple-800"
                  >
                    Apply Now
                  </button>

                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <Bookmark
              size={45}
              className="mx-auto text-purple-300 mb-4"
            />

            <h3 className="text-lg font-bold text-gray-800">
              No Saved Jobs Found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Save jobs from the Find Jobs page to see them here.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Categories");
              }}
              className="mt-5 text-purple-700 font-semibold text-sm"
            >
              Clear Filters
            </button>
          </div>
        )}

        <p className="text-center text-gray-400 text-xs mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#24005A]">
                Job Details
              </h2>

              <button onClick={() => setSelectedJob(null)}>
                <X size={22} />
              </button>
            </div>

            <div className="flex items-center gap-3 bg-purple-50 p-4 rounded-xl mb-5">
              <div className="w-12 h-12 rounded-xl bg-purple-200 text-purple-800 flex items-center justify-center font-bold text-xl">
                {selectedJob.logo}
              </div>

              <div>
                <h3 className="font-bold text-gray-800">
                  {selectedJob.role}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedJob.company}
                </p>
              </div>
            </div>

            <div className="space-y-4">

              <Info icon={MapPin} label={selectedJob.location} />
              <Info icon={IndianRupee} label={selectedJob.salary} />
              <Info icon={BriefcaseBusiness} label={selectedJob.type} />
              <Info icon={Clock} label={selectedJob.experience} />

              <div>
                <p className="text-xs text-gray-400 mb-2">
                  Job Description
                </p>
                <p className="text-sm text-gray-600 leading-6">
                  {selectedJob.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-2">
                  Required Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            <button
              onClick={() => handleApply(selectedJob)}
              className="w-full mt-6 bg-purple-700 text-white py-3 rounded-xl font-semibold hover:bg-purple-800"
            >
              Apply for This Job
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

/* Statistics Card */
function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold text-[#24005A] mt-2">
          {value}
        </h3>
      </div>

      <div className="p-3 rounded-xl bg-purple-100 text-purple-700">
        <Icon size={25} />
      </div>
    </div>
  );
}

/* Job Info */
function Info({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-500">
      <Icon size={16} className="text-purple-600 shrink-0" />
      <span>{label}</span>
    </div>
  );
}
