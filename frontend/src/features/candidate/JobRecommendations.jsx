
import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Sparkles,
  Bookmark,
  SlidersHorizontal,
  Clock,
  Building2,
  ChevronRight,
  CheckCircle2,
  X,
  Filter,
  TrendingUp,
  GraduationCap,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const jobsData = [
  {
    id: 1,
    company: "Google",
    logo: "G",
    role: "Frontend Developer",
    location: "Bangalore",
    salary: "₹6 - ₹12 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    posted: "2 days ago",
    match: 96,
    category: "Frontend",
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
    description:
      "Build responsive web applications and develop reusable frontend components using modern technologies.",
    featured: true,
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "M",
    role: "Software Engineer",
    location: "Hyderabad",
    salary: "₹8 - ₹15 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    posted: "1 day ago",
    match: 92,
    category: "Software",
    skills: ["Java", "Python", "DSA", "SQL"],
    description:
      "Work with engineering teams to build scalable software solutions and improve application performance.",
    featured: true,
  },
  {
    id: 3,
    company: "Amazon",
    logo: "A",
    role: "Full Stack Developer",
    location: "Bangalore",
    salary: "₹7 - ₹14 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    posted: "3 days ago",
    match: 89,
    category: "Full Stack",
    skills: ["React.js", "Node.js", "MongoDB", "JavaScript"],
    description:
      "Develop frontend and backend features for scalable web applications.",
    featured: false,
  },
  {
    id: 4,
    company: "Infosys",
    logo: "I",
    role: "Python Developer",
    location: "Pune",
    salary: "₹4 - ₹8 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    posted: "4 days ago",
    match: 87,
    category: "Backend",
    skills: ["Python", "Django", "SQL", "REST API"],
    description:
      "Develop backend services, APIs and database-driven applications using Python.",
    featured: false,
  },
  {
    id: 5,
    company: "Adobe",
    logo: "A",
    role: "UI/UX Designer",
    location: "Noida",
    salary: "₹5 - ₹10 LPA",
    experience: "1-2 Years",
    type: "Full Time",
    posted: "5 days ago",
    match: 84,
    category: "Design",
    skills: ["Figma", "UI Design", "Wireframing", "Prototyping"],
    description:
      "Design intuitive user interfaces and create engaging digital experiences.",
    featured: false,
  },
  {
    id: 6,
    company: "TCS",
    logo: "T",
    role: "Java Developer",
    location: "Chennai",
    salary: "₹4 - ₹9 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    posted: "6 days ago",
    match: 82,
    category: "Backend",
    skills: ["Java", "Spring Boot", "SQL", "Git"],
    description:
      "Build and maintain enterprise applications using Java and Spring Boot.",
    featured: false,
  },
  {
    id: 7,
    company: "Wipro",
    logo: "W",
    role: "Data Analyst",
    location: "Delhi",
    salary: "₹4 - ₹7 LPA",
    experience: "0-2 Years",
    type: "Internship",
    posted: "1 day ago",
    match: 78,
    category: "Data",
    skills: ["Python", "SQL", "Excel", "Power BI"],
    description:
      "Analyze business data, prepare reports and generate useful insights.",
    featured: false,
  },
  {
    id: 8,
    company: "Accenture",
    logo: "A",
    role: "Machine Learning Engineer",
    location: "Mumbai",
    salary: "₹8 - ₹16 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    posted: "2 days ago",
    match: 94,
    category: "AI/ML",
    skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
    description:
      "Develop machine learning models and work on AI-based business solutions.",
    featured: true,
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Full Stack",
  "Software",
  "Data",
  "AI/ML",
  "Design",
];

export default function JobRecommendations() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [sortBy, setSortBy] = useState("match");
  const [savedJobs, setSavedJobs] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = useMemo(() => {
    let result = jobsData.filter((job) => {
      const matchesSearch =
        job.role.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      const matchesLocation = job.location
        .toLowerCase()
        .includes(location.toLowerCase());

      const matchesCategory =
        category === "All" || job.category === category;

      const matchesType =
        jobType === "All" || job.type === jobType;

      const matchesSaved =
        !showSavedOnly || savedJobs.includes(job.id);

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesType &&
        matchesSaved
      );
    });

    if (sortBy === "match") {
      result.sort((a, b) => b.match - a.match);
    } else if (sortBy === "recent") {
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [
    search,
    location,
    category,
    jobType,
    sortBy,
    savedJobs,
    showSavedOnly,
  ]);

  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("All");
    setJobType("All");
    setShowSavedOnly(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Section */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
              AI Job Recommendations
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Discover jobs matched to your skills and career interests.
            </p>
          </div>

          <button
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm ${
              showSavedOnly
                ? "bg-purple-700 text-white"
                : "bg-white text-purple-700 border border-purple-200"
            }`}
          >
            <Bookmark size={18} />
            Saved Jobs ({savedJobs.length})
          </button>

        </div>

        {/* AI Banner */}
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 md:p-8 text-white mb-7">

          <div className="flex flex-col md:flex-row justify-between gap-5">

            <div>
              <div className="flex items-center gap-2 text-purple-200 mb-3">
                <Sparkles size={19} />
                <span className="text-sm font-semibold">
                  AI POWERED MATCHING
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Find Your Perfect Job
              </h2>

              <p className="text-purple-100 text-sm max-w-xl leading-6">
                Our recommendation demo ranks jobs based on skills,
                experience and job preferences.
              </p>

              <div className="flex flex-wrap gap-4 mt-5 text-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  Skills Matching
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  Smart Ranking
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  Career Discovery
                </span>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-white/15 flex items-center justify-center">
                <Sparkles size={65} className="text-white" />
              </div>
            </div>

          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

          <StatCard
            title="Recommended Jobs"
            value={jobsData.length}
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="High Match Jobs"
            value={jobsData.filter((job) => job.match >= 90).length}
            icon={TrendingUp}
          />

          <StatCard
            title="Saved Jobs"
            value={savedJobs.length}
            icon={Bookmark}
          />

        </div>

        {/* Search */}
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">

          <h2 className="font-bold text-[#24005A] mb-4">
            Search Your Dream Job
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3.5 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title, company, skill"
                className="w-full border border-gray-200 rounded-xl pl-10 pr-3 py-3 outline-none focus:ring-2 focus:ring-purple-300 text-sm"
              />
            </div>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-3 top-3.5 text-gray-400"
              />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full border border-gray-200 rounded-xl pl-10 pr-3 py-3 outline-none focus:ring-2 focus:ring-purple-300 text-sm"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 rounded-xl px-3 py-3 outline-none focus:ring-2 focus:ring-purple-300 text-sm bg-white"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 border border-purple-200 text-purple-700 rounded-xl py-3 font-semibold text-sm hover:bg-purple-50"
            >
              <SlidersHorizontal size={18} />
              {showFilters ? "Hide Filters" : "More Filters"}
            </button>

          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Job Type
                </label>

                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300 bg-white"
                >
                  <option value="All">All Types</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sort By
                </label>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-300 bg-white"
                >
                  <option value="match">Highest AI Match</option>
                  <option value="recent">Recently Posted</option>
                </select>
              </div>

            </div>
          )}

          <button
            onClick={clearFilters}
            className="text-purple-700 text-sm font-semibold mt-4 hover:underline"
          >
            Clear all filters
          </button>

        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap ${
                category === item
                  ? "bg-purple-700 text-white"
                  : "bg-white text-purple-700 hover:bg-purple-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Results Heading */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#24005A]">
              {showSavedOnly ? "Your Saved Jobs" : "Recommended For You"}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {filteredJobs.length} jobs found
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-purple-700">
            <Star size={16} />
            AI Ranked
          </div>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50 hover:shadow-md transition"
            >

              {/* Company and Save */}
              <div className="flex justify-between gap-3">

                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center text-xl font-bold">
                    {job.logo}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800">
                      {job.role}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {job.company}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => toggleSave(job.id)}
                  className={`p-2 rounded-lg h-fit ${
                    savedJobs.includes(job.id)
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-50 text-gray-500 hover:text-purple-700"
                  }`}
                  title="Save job"
                >
                  <Bookmark
                    size={19}
                    fill={
                      savedJobs.includes(job.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

              </div>

              {/* Match Score */}
              <div className="bg-purple-50 rounded-xl p-3 mt-5">

                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2 text-purple-800 font-semibold text-sm">
                    <Sparkles size={16} />
                    AI Match Score
                  </span>

                  <span className="font-bold text-purple-800">
                    {job.match}%
                  </span>
                </div>

                <div className="w-full h-2 bg-purple-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-700 rounded-full"
                    style={{ width: `${job.match}%` }}
                  />
                </div>

              </div>

              {/* Job Information */}
              <div className="grid grid-cols-2 gap-4 mt-5">

                <JobInfo
                  icon={MapPin}
                  value={job.location}
                />

                <JobInfo
                  icon={IndianRupee}
                  value={job.salary}
                />

                <JobInfo
                  icon={BriefcaseBusiness}
                  value={job.experience}
                />

                <JobInfo
                  icon={Clock}
                  value={job.type}
                />

              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-6 mt-5">
                {job.description}
              </p>

              {/* Skills */}
              <div className="mt-4">
                <p className="text-xs font-semibold text-gray-500 mb-2">
                  REQUIRED SKILLS
                </p>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">

                <span className="text-xs text-gray-400">
                  Posted {job.posted}
                </span>

                <div className="flex gap-2">

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="px-3 py-2 rounded-lg border border-purple-200 text-purple-700 text-sm font-semibold hover:bg-purple-50"
                  >
                    Quick View
                  </button>

                  <Link
                    to="/candidate/job-details"
                    className="flex items-center gap-1 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-sm font-semibold"
                  >
                    Details
                    <ChevronRight size={16} />
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <Search size={45} className="mx-auto text-purple-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-800">
              No jobs found
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Try changing your search or filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-5 bg-purple-700 text-white px-5 py-2.5 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

        <p className="text-center text-gray-400 text-xs mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Quick View Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-xl font-bold text-[#24005A]">
                  Job Quick View
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedJob.company}
                </p>
              </div>

              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="text-lg font-bold text-gray-800">
              {selectedJob.role}
            </h3>

            <p className="text-sm text-gray-500 mt-3 leading-6">
              {selectedJob.description}
            </p>

            <div className="mt-5 space-y-3">
              <JobInfo icon={MapPin} value={selectedJob.location} />
              <JobInfo icon={IndianRupee} value={selectedJob.salary} />
              <JobInfo icon={GraduationCap} value={selectedJob.experience} />
              <JobInfo icon={Building2} value={selectedJob.type} />
            </div>

            <div className="mt-5">
              <p className="font-semibold text-sm text-gray-700 mb-2">
                Required Skills
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedJob.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-100 text-purple-800 px-3 py-1.5 rounded-lg text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/candidate/job-details"
              onClick={() => setSelectedJob(null)}
              className="block text-center bg-purple-700 text-white py-3 rounded-xl mt-6 font-semibold"
            >
              View Full Job Details
            </Link>

          </div>
        </div>
      )}

    </div>
  );
}

/* Reusable Components */

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex justify-between items-center">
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

function JobInfo({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <Icon size={16} className="text-purple-600 shrink-0" />
      <span>{value}</span>
    </div>
  );
}
