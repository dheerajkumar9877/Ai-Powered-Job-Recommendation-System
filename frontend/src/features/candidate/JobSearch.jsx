
import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Clock,
  Bookmark,
  SlidersHorizontal,
  Building2,
  ChevronRight,
  X,
  Filter,
  Sparkles,
  RotateCcw,
  GraduationCap,
  Users,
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
    salary: 1200000,
    salaryText: "₹6 - ₹12 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    category: "Frontend",
    posted: "2 days ago",
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
    description:
      "Develop responsive web applications and reusable UI components using modern frontend technologies.",
    applicants: 120,
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "M",
    role: "Software Engineer",
    location: "Hyderabad",
    salary: 1500000,
    salaryText: "₹8 - ₹15 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    category: "Software",
    posted: "1 day ago",
    skills: ["Java", "Python", "DSA", "SQL"],
    description:
      "Build scalable software applications and collaborate with engineering teams.",
    applicants: 90,
  },
  {
    id: 3,
    company: "Amazon",
    logo: "A",
    role: "Full Stack Developer",
    location: "Bangalore",
    salary: 1400000,
    salaryText: "₹7 - ₹14 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    category: "Full Stack",
    posted: "3 days ago",
    skills: ["React.js", "Node.js", "MongoDB", "JavaScript"],
    description:
      "Develop frontend and backend features for scalable web applications.",
    applicants: 150,
  },
  {
    id: 4,
    company: "Infosys",
    logo: "I",
    role: "Python Developer",
    location: "Pune",
    salary: 800000,
    salaryText: "₹4 - ₹8 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    category: "Backend",
    posted: "4 days ago",
    skills: ["Python", "Django", "SQL", "REST API"],
    description:
      "Create backend services and database-driven applications using Python.",
    applicants: 75,
  },
  {
    id: 5,
    company: "Adobe",
    logo: "A",
    role: "UI/UX Designer",
    location: "Noida",
    salary: 1000000,
    salaryText: "₹5 - ₹10 LPA",
    experience: "1-2 Years",
    type: "Full Time",
    category: "Design",
    posted: "5 days ago",
    skills: ["Figma", "UI Design", "Wireframing", "Prototyping"],
    description:
      "Design intuitive user interfaces and create engaging digital experiences.",
    applicants: 60,
  },
  {
    id: 6,
    company: "TCS",
    logo: "T",
    role: "Java Developer",
    location: "Chennai",
    salary: 900000,
    salaryText: "₹4 - ₹9 LPA",
    experience: "0-2 Years",
    type: "Full Time",
    category: "Backend",
    posted: "6 days ago",
    skills: ["Java", "Spring Boot", "SQL", "Git"],
    description:
      "Develop and maintain enterprise applications using Java and Spring Boot.",
    applicants: 110,
  },
  {
    id: 7,
    company: "Wipro",
    logo: "W",
    role: "Data Analyst",
    location: "Delhi",
    salary: 700000,
    salaryText: "₹4 - ₹7 LPA",
    experience: "0-2 Years",
    type: "Internship",
    category: "Data",
    posted: "1 day ago",
    skills: ["Python", "SQL", "Excel", "Power BI"],
    description:
      "Analyze business data, prepare reports and generate useful insights.",
    applicants: 55,
  },
  {
    id: 8,
    company: "Accenture",
    logo: "A",
    role: "Machine Learning Engineer",
    location: "Mumbai",
    salary: 1600000,
    salaryText: "₹8 - ₹16 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    category: "AI/ML",
    posted: "2 days ago",
    skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
    description:
      "Build machine learning models and develop AI-based business solutions.",
    applicants: 85,
  },
  {
    id: 9,
    company: "Flipkart",
    logo: "F",
    role: "React Developer Intern",
    location: "Bangalore",
    salary: 400000,
    salaryText: "₹3 - ₹4 LPA",
    experience: "Fresher",
    type: "Internship",
    category: "Frontend",
    posted: "Today",
    skills: ["React.js", "JavaScript", "CSS", "Git"],
    description:
      "Work with the frontend team to develop and improve web applications.",
    applicants: 40,
  },
  {
    id: 10,
    company: "IBM",
    logo: "I",
    role: "Cloud Engineer",
    location: "Hyderabad",
    salary: 1100000,
    salaryText: "₹6 - ₹11 LPA",
    experience: "1-3 Years",
    type: "Full Time",
    category: "Software",
    posted: "3 days ago",
    skills: ["AWS", "Azure", "Docker", "Linux"],
    description:
      "Work on cloud infrastructure, deployment and application management.",
    applicants: 65,
  },
];

const categories = [
  "All Categories",
  "Frontend",
  "Backend",
  "Full Stack",
  "Software",
  "Design",
  "Data",
  "AI/ML",
];

export default function JobSearch() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [jobType, setJobType] = useState("All");
  const [experience, setExperience] = useState("All");
  const [salary, setSalary] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [savedJobs, setSavedJobs] = useState([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = useMemo(() => {
    let result = jobsData.filter((job) => {
      const query = search.toLowerCase();

      const matchesSearch =
        job.role.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesLocation = job.location
        .toLowerCase()
        .includes(location.toLowerCase());

      const matchesCategory =
        category === "All Categories" || job.category === category;

      const matchesType =
        jobType === "All" || job.type === jobType;

      const matchesExperience =
        experience === "All" || job.experience === experience;

      const matchesSalary =
        salary === "All" ||
        (salary === "Under 5 LPA" && job.salary < 500000) ||
        (salary === "5-10 LPA" &&
          job.salary >= 500000 &&
          job.salary <= 1000000) ||
        (salary === "Above 10 LPA" && job.salary > 1000000);

      const matchesSaved =
        !savedOnly || savedJobs.includes(job.id);

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesType &&
        matchesExperience &&
        matchesSalary &&
        matchesSaved
      );
    });

    if (sortBy === "salary-high") {
      result.sort((a, b) => b.salary - a.salary);
    } else if (sortBy === "salary-low") {
      result.sort((a, b) => a.salary - b.salary);
    } else if (sortBy === "company") {
      result.sort((a, b) => a.company.localeCompare(b.company));
    } else {
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [
    search,
    location,
    category,
    jobType,
    experience,
    salary,
    sortBy,
    savedJobs,
    savedOnly,
  ]);

  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("All Categories");
    setJobType("All");
    setExperience("All");
    setSalary("All");
    setSortBy("newest");
    setSavedOnly(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
              Find Jobs
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Search thousands of opportunities and find your next career.
            </p>
          </div>

          <button
            onClick={() => setSavedOnly(!savedOnly)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm ${
              savedOnly
                ? "bg-purple-700 text-white"
                : "bg-white text-purple-700 border border-purple-200"
            }`}
          >
            <Bookmark size={18} />
            Saved Jobs ({savedJobs.length})
          </button>
        </div>

        {/* Banner */}
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 md:p-8 text-white mb-7">
          <div className="flex justify-between items-center gap-5">
            <div>
              <div className="flex items-center gap-2 text-purple-200 mb-3">
                <Sparkles size={18} />
                <span className="text-sm font-semibold">
                  CAREER OPPORTUNITIES
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Search Your Dream Job
              </h2>

              <p className="text-purple-100 text-sm max-w-xl">
                Explore opportunities from leading companies and discover
                roles that match your career goals.
              </p>
            </div>

            <div className="hidden md:flex w-24 h-24 rounded-full bg-white/15 items-center justify-center">
              <BriefcaseBusiness size={50} />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          <StatCard
            title="Available Jobs"
            value={jobsData.length}
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Companies"
            value={new Set(jobsData.map((job) => job.company)).size}
            icon={Building2}
          />

          <StatCard
            title="Saved Jobs"
            value={savedJobs.length}
            icon={Bookmark}
          />
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">

          <h2 className="font-bold text-[#24005A] mb-4">
            Search Jobs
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
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-300"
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
                placeholder="Enter location"
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300 bg-white"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex justify-center items-center gap-2 border border-purple-200 text-purple-700 rounded-xl py-3 font-semibold text-sm hover:bg-purple-50"
            >
              <SlidersHorizontal size={18} />
              {showFilters ? "Hide Filters" : "Advanced Filters"}
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100">

              <FilterSelect
                label="Job Type"
                value={jobType}
                onChange={setJobType}
                options={["All", "Full Time", "Internship"]}
              />

              <FilterSelect
                label="Experience"
                value={experience}
                onChange={setExperience}
                options={[
                  "All",
                  "Fresher",
                  "0-2 Years",
                  "1-2 Years",
                  "1-3 Years",
                ]}
              />

              <FilterSelect
                label="Salary Range"
                value={salary}
                onChange={setSalary}
                options={[
                  "All",
                  "Under 5 LPA",
                  "5-10 LPA",
                  "Above 10 LPA",
                ]}
              />

              <FilterSelect
                label="Sort By"
                value={sortBy}
                onChange={setSortBy}
                options={[
                  { value: "newest", label: "Recently Posted" },
                  { value: "salary-high", label: "Salary: High to Low" },
                  { value: "salary-low", label: "Salary: Low to High" },
                  { value: "company", label: "Company Name" },
                ]}
              />

            </div>
          )}

          <div className="flex flex-wrap justify-between items-center gap-3 mt-5">
            <p className="text-sm text-gray-500">
              Showing {filteredJobs.length} of {jobsData.length} jobs
            </p>

            <button
              onClick={resetFilters}
              className="flex items-center gap-2 text-purple-700 text-sm font-semibold hover:underline"
            >
              <RotateCcw size={15} />
              Reset Filters
            </button>
          </div>

        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#24005A]">
              {savedOnly ? "Saved Jobs" : "All Available Jobs"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Explore the latest opportunities.
            </p>
          </div>
        </div>

        {/* Job List */}
        <div className="space-y-4">

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-purple-50 hover:shadow-md transition"
            >

              <div className="flex flex-col sm:flex-row justify-between gap-4">

                {/* Company */}
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-700 shrink-0">
                    {job.logo}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {job.role}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {job.company}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={15} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <IndianRupee size={15} />
                        {job.salaryText}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Save */}
                <button
                  onClick={() => toggleSave(job.id)}
                  className={`p-3 rounded-xl h-fit self-start ${
                    savedJobs.includes(job.id)
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-50 text-gray-500 hover:text-purple-700"
                  }`}
                  title="Save Job"
                >
                  <Bookmark
                    size={20}
                    fill={
                      savedJobs.includes(job.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

              </div>

              {/* Job Tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                <JobTag icon={BriefcaseBusiness} text={job.type} />
                <JobTag icon={GraduationCap} text={job.experience} />
                <JobTag icon={Building2} text={job.category} />
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-6 mt-4">
                {job.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-5 pt-4 border-t border-gray-100">

                <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {job.posted}
                  </span>

                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {job.applicants} Applicants
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="px-4 py-2 rounded-lg border border-purple-200 text-purple-700 text-sm font-semibold hover:bg-purple-50"
                  >
                    Quick View
                  </button>

                  <Link
                    to="/candidate/job-details"
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold"
                  >
                    View Details
                    <ChevronRight size={16} />
                  </Link>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Empty Results */}
        {filteredJobs.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <Search
              size={45}
              className="mx-auto text-purple-300 mb-4"
            />
            <h3 className="text-lg font-bold text-gray-800">
              No jobs found
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Try another keyword or change your filters.
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 px-5 py-3 bg-purple-700 text-white rounded-xl font-semibold"
            >
              Clear Filters
            </button>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Quick View Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-[#24005A]">
                Job Details
              </h2>

              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center text-xl font-bold">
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

            <p className="text-sm text-gray-600 leading-6">
              {selectedJob.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-5">
              <JobInfo
                icon={MapPin}
                value={selectedJob.location}
              />
              <JobInfo
                icon={IndianRupee}
                value={selectedJob.salaryText}
              />
              <JobInfo
                icon={BriefcaseBusiness}
                value={selectedJob.type}
              />
              <JobInfo
                icon={GraduationCap}
                value={selectedJob.experience}
              />
            </div>

            <div className="mt-5">
              <p className="font-semibold text-sm mb-2">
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

function JobTag({ icon: Icon, text }) {
  return (
    <span className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold">
      <Icon size={15} />
      {text}
    </span>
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

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-purple-300 bg-white"
      >
        {options.map((option) => {
          const optionValue =
            typeof option === "string" ? option : option.value;

          const optionLabel =
            typeof option === "string" ? option : option.label;

          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
}
