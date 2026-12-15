
import React, { useMemo, useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Clock,
  FileText,
  CheckCircle2,
  XCircle,
  Clock3,
  Eye,
  Building2,
  Filter,
  ChevronRight,
  X,
  UserRound,
  Bell,
  Send,
  CalendarCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const initialApplications = [
  {
    id: 1,
    company: "Google",
    logo: "G",
    role: "Frontend Developer",
    location: "Bangalore, India",
    salary: "₹6 - ₹12 LPA",
    appliedDate: "10 Dec 2026",
    status: "Interview",
    interviewDate: "20 Dec 2026",
    type: "Full Time",
    experience: "1-3 Years",
    description:
      "Frontend development role involving React, JavaScript and responsive web applications.",
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "M",
    role: "Software Engineer",
    location: "Hyderabad, India",
    salary: "₹8 - ₹15 LPA",
    appliedDate: "09 Dec 2026",
    status: "Shortlisted",
    interviewDate: "Not scheduled",
    type: "Full Time",
    experience: "0-2 Years",
    description:
      "Software engineering position focused on scalable applications and problem solving.",
  },
  {
    id: 3,
    company: "Amazon",
    logo: "A",
    role: "Full Stack Developer",
    location: "Bangalore, India",
    salary: "₹7 - ₹14 LPA",
    appliedDate: "08 Dec 2026",
    status: "Pending",
    interviewDate: "Not scheduled",
    type: "Full Time",
    experience: "1-3 Years",
    description:
      "Full stack development using React, Node.js and database technologies.",
  },
  {
    id: 4,
    company: "Infosys",
    logo: "I",
    role: "Python Developer",
    location: "Pune, India",
    salary: "₹4 - ₹8 LPA",
    appliedDate: "05 Dec 2026",
    status: "Selected",
    interviewDate: "10 Dec 2026",
    type: "Full Time",
    experience: "0-2 Years",
    description:
      "Python development position involving backend services and APIs.",
  },
  {
    id: 5,
    company: "TCS",
    logo: "T",
    role: "Java Developer",
    location: "Chennai, India",
    salary: "₹4 - ₹9 LPA",
    appliedDate: "03 Dec 2026",
    status: "Rejected",
    interviewDate: "Not scheduled",
    type: "Full Time",
    experience: "0-2 Years",
    description:
      "Java development role involving enterprise application development.",
  },
  {
    id: 6,
    company: "Adobe",
    logo: "A",
    role: "UI/UX Designer",
    location: "Noida, India",
    salary: "₹5 - ₹10 LPA",
    appliedDate: "01 Dec 2026",
    status: "Under Review",
    interviewDate: "Not scheduled",
    type: "Full Time",
    experience: "1-2 Years",
    description:
      "Designing user interfaces and creating digital user experiences.",
  },
];

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700",
  "Under Review": "bg-blue-100 text-blue-700",
  Shortlisted: "bg-indigo-100 text-indigo-700",
  Interview: "bg-purple-100 text-purple-700",
  Selected: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const statusIcons = {
  Pending: Clock3,
  "Under Review": Eye,
  Shortlisted: CheckCircle2,
  Interview: CalendarCheck,
  Selected: CheckCircle2,
  Rejected: XCircle,
};

const filters = [
  "All",
  "Pending",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Selected",
  "Rejected",
];

export default function MyApplications() {
  const [applications] = useState(initialApplications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const matchesStatus =
        activeFilter === "All" ||
        application.status === activeFilter;

      const matchesSearch =
        application.company.toLowerCase().includes(search.toLowerCase()) ||
        application.role.toLowerCase().includes(search.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [applications, activeFilter, search]);

  const getCount = (status) => {
    if (status === "All") return applications.length;

    return applications.filter(
      (application) => application.status === status
    ).length;
  };

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "purple",
    },
    {
      title: "Under Review",
      value: getCount("Under Review") + getCount("Pending"),
      icon: Clock,
      color: "yellow",
    },
    {
      title: "Interviews",
      value: getCount("Interview") + getCount("Shortlisted"),
      icon: CalendarCheck,
      color: "blue",
    },
    {
      title: "Selected",
      value: getCount("Selected"),
      icon: CheckCircle2,
      color: "green",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
              My Applications
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Track and manage all your job applications.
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
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 md:p-8 text-white mb-7">
          <div className="flex justify-between items-center gap-4">
            <div>
              <p className="text-purple-200 text-sm font-semibold mb-2">
                APPLICATION TRACKER
              </p>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Manage Your Job Applications
              </h2>

              <p className="text-purple-100 text-sm max-w-xl leading-6">
                Stay informed about your application progress,
                interview schedules and selection status.
              </p>
            </div>

            <FileText
              size={75}
              className="hidden md:block text-purple-200 opacity-80"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Search */}
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-3.5 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or job title..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-2 mt-5 mb-3">
            <Filter size={17} className="text-purple-700" />
            <span className="text-sm font-semibold text-gray-700">
              Filter by Status
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition ${
                  activeFilter === filter
                    ? "bg-purple-700 text-white"
                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                {filter}
                <span className="ml-2 opacity-75">
                  {getCount(filter)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Applications Heading */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#24005A]">
              Application History
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {filteredApplications.length} applications found
            </p>
          </div>

          <Link
            to="/candidate/job-search"
            className="hidden sm:flex items-center gap-2 bg-purple-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-purple-800"
          >
            <Search size={17} />
            Find More Jobs
          </Link>
        </div>

        {/* Application Cards */}
        <div className="space-y-4">

          {filteredApplications.map((application) => {
            const StatusIcon = statusIcons[application.status];

            return (
              <div
                key={application.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50 hover:shadow-md transition"
              >

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

                  {/* Company Information */}
                  <div className="flex gap-4">

                    <div className="w-14 h-14 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center text-2xl font-bold shrink-0">
                      {application.logo}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {application.role}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {application.company}
                      </p>

                      <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {application.location}
                        </span>

                        <span className="flex items-center gap-1">
                          <BriefcaseBusiness size={14} />
                          {application.type}
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Status */}
                  <div className="md:text-right">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold ${statusStyles[application.status]}`}
                    >
                      <StatusIcon size={15} />
                      {application.status}
                    </span>

                    <p className="text-xs text-gray-400 mt-2">
                      Applied: {application.appliedDate}
                    </p>
                  </div>

                </div>

                {/* Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-gray-100 py-4 mt-5">

                  <Detail
                    icon={IndianRupee}
                    label="Salary"
                    value={application.salary}
                  />

                  <Detail
                    icon={CalendarDays}
                    label="Applied Date"
                    value={application.appliedDate}
                  />

                  <Detail
                    icon={Clock}
                    label="Interview Date"
                    value={application.interviewDate}
                  />

                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">

                  <span className="text-xs text-gray-400">
                    Application ID: APP-2026-{application.id}
                  </span>

                  <button
                    onClick={() => setSelectedApplication(application)}
                    className="flex items-center gap-2 text-purple-700 font-semibold text-sm hover:text-purple-900"
                  >
                    View Application
                    <ChevronRight size={17} />
                  </button>

                </div>

              </div>
            );
          })}

        </div>

        {/* Empty State */}
        {filteredApplications.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <Search
              size={45}
              className="mx-auto text-purple-300 mb-4"
            />

            <h3 className="text-lg font-bold text-gray-800">
              No Applications Found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Try another search term or select a different status.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All");
              }}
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

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#24005A]">
                  Application Details
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  APP-2026-{selectedApplication.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex items-center gap-3 bg-purple-50 p-4 rounded-xl mb-5">
              <div className="w-12 h-12 rounded-xl bg-purple-200 text-purple-800 flex items-center justify-center font-bold text-xl">
                {selectedApplication.logo}
              </div>

              <div>
                <h3 className="font-bold text-gray-800">
                  {selectedApplication.role}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedApplication.company}
                </p>
              </div>
            </div>

            <div className="space-y-4">

              <Detail
                icon={MapPin}
                label="Location"
                value={selectedApplication.location}
              />

              <Detail
                icon={IndianRupee}
                label="Salary"
                value={selectedApplication.salary}
              />

              <Detail
                icon={CalendarDays}
                label="Application Date"
                value={selectedApplication.appliedDate}
              />

              <Detail
                icon={CalendarCheck}
                label="Interview Date"
                value={selectedApplication.interviewDate}
              />

              <Detail
                icon={BriefcaseBusiness}
                label="Experience"
                value={selectedApplication.experience}
              />

              <div>
                <p className="text-xs text-gray-400 mb-1">
                  Job Description
                </p>
                <p className="text-sm text-gray-600 leading-6">
                  {selectedApplication.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-2">
                  Current Application Status
                </p>

                <span
                  className={`inline-flex px-4 py-2 rounded-full text-sm font-bold ${statusStyles[selectedApplication.status]}`}
                >
                  {selectedApplication.status}
                </span>
              </div>

            </div>

            <button
              onClick={() => setSelectedApplication(null)}
              className="w-full mt-6 bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl font-semibold"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

/* Statistics Card */
function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    purple: "bg-purple-100 text-purple-700",
    yellow: "bg-yellow-100 text-yellow-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold text-[#24005A] mt-2">
          {value}
        </h3>
      </div>

      <div className={`p-3 rounded-xl ${colors[color]}`}>
        <Icon size={25} />
      </div>
    </div>
  );
}

/* Application Detail */
function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 bg-purple-50 text-purple-700 rounded-lg">
        <Icon size={17} />
      </div>

      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-gray-700 mt-1">
          {value}
        </p>
      </div>
    </div>
  );
}
