
import React, { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Video,
  Building2,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock3,
  BriefcaseBusiness,
  ChevronRight,
  Bell,
  UserRound,
  Menu,
  X,
  CalendarCheck,
  FileText,
} from "lucide-react";

import Sidebar from "../../components/Sidebar";

const interviews = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    date: "20 Dec 2026",
    time: "10:30 AM",
    type: "Technical Round",
    mode: "Video Interview",
    location: "Google Meet",
    status: "Scheduled",
    color: "blue",
    description: "Technical discussion about React, JavaScript and frontend development.",
    interviewer: "HR Team",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer",
    date: "18 Dec 2026",
    time: "02:00 PM",
    type: "HR Round",
    mode: "Online",
    location: "Microsoft Teams",
    status: "Shortlisted",
    color: "green",
    description: "HR discussion and evaluation of communication skills.",
    interviewer: "Recruitment Team",
  },
  {
    id: 3,
    company: "Amazon",
    role: "Full Stack Developer",
    date: "15 Dec 2026",
    time: "11:00 AM",
    type: "Technical Round",
    mode: "Video Interview",
    location: "Online",
    status: "Pending",
    color: "yellow",
    description: "Waiting for confirmation from the recruiter.",
    interviewer: "Hiring Manager",
  },
  {
    id: 4,
    company: "Infosys",
    role: "Python Developer",
    date: "10 Dec 2026",
    time: "09:30 AM",
    type: "Final Round",
    mode: "Online",
    location: "Google Meet",
    status: "Completed",
    color: "purple",
    description: "Final technical interview completed.",
    interviewer: "Technical Panel",
  },
  {
    id: 5,
    company: "TCS",
    role: "Java Developer",
    date: "05 Dec 2026",
    time: "01:00 PM",
    type: "HR Round",
    mode: "Online",
    location: "Microsoft Teams",
    status: "Selected",
    color: "green",
    description: "Congratulations! You have been selected.",
    interviewer: "HR Department",
  },
  {
    id: 6,
    company: "Wipro",
    role: "UI Developer",
    date: "02 Dec 2026",
    time: "03:00 PM",
    type: "Technical Round",
    mode: "Online",
    location: "Google Meet",
    status: "Rejected",
    color: "red",
    description: "Application status updated by the recruiter.",
    interviewer: "Interview Panel",
  },
];

const statusStyles = {
  Scheduled: "bg-blue-100 text-blue-700",
  Shortlisted: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Completed: "bg-purple-100 text-purple-700",
  Selected: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-red-100 text-red-700",
};

const statusIcons = {
  Scheduled: CalendarCheck,
  Shortlisted: CheckCircle2,
  Pending: Clock3,
  Completed: CheckCircle2,
  Selected: CheckCircle2,
  Rejected: XCircle,
};

export default function InterviewStatus() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filters = [
    "All",
    "Scheduled",
    "Pending",
    "Shortlisted",
    "Completed",
    "Selected",
    "Rejected",
  ];

  const filteredInterviews = interviews.filter((interview) => {
    const matchesFilter =
      activeFilter === "All" || interview.status === activeFilter;

    const matchesSearch =
      interview.company.toLowerCase().includes(search.toLowerCase()) ||
      interview.role.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const counts = {
    total: interviews.length,
    scheduled: interviews.filter((i) => i.status === "Scheduled").length,
    pending: interviews.filter((i) => i.status === "Pending").length,
    selected: interviews.filter((i) => i.status === "Selected").length,
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF] flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileMenu(false)}
          />
          <div className="relative w-72 h-full bg-white">
            <button
              onClick={() => setMobileMenu(false)}
              className="absolute right-3 top-3 z-10 p-2"
            >
              <X size={22} />
            </button>
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 bg-white rounded-xl"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
                Interview Status
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Track your interviews and application progress.
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <button className="relative bg-white p-3 rounded-xl shadow-sm">
              <Bell size={20} className="text-purple-700" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl">
              <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                <UserRound className="text-purple-700" size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">
                  Candidate
                </p>
                <p className="text-xs text-gray-500">Job Seeker</p>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#9333EA] rounded-2xl p-6 md:p-8 text-white mb-7">
          <div className="flex flex-col md:flex-row justify-between gap-5">
            <div>
              <p className="text-purple-200 text-sm mb-2">
                YOUR CAREER JOURNEY
              </p>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Interview Dashboard
              </h2>
              <p className="text-purple-100 text-sm max-w-xl">
                Stay updated with your interview schedules, recruiter
                responses and selection progress.
              </p>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <CalendarDays size={75} className="text-purple-200 opacity-80" />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

          <StatCard
            title="Total Interviews"
            value={counts.total}
            icon={BriefcaseBusiness}
            color="purple"
          />

          <StatCard
            title="Scheduled"
            value={counts.scheduled}
            icon={CalendarCheck}
            color="blue"
          />

          <StatCard
            title="Pending"
            value={counts.pending}
            icon={Clock}
            color="yellow"
          />

          <StatCard
            title="Selected"
            value={counts.selected}
            icon={CheckCircle2}
            color="green"
          />

        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">

          <div className="flex flex-col md:flex-row gap-4 justify-between">

            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-3.5 text-gray-400"
                size={19}
              />
              <input
                type="text"
                placeholder="Search company or job role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <div className="flex items-center gap-2 text-purple-700">
              <Filter size={19} />
              <span className="font-medium text-sm">Filter Interviews</span>
            </div>

          </div>

          <div className="flex gap-2 overflow-x-auto mt-5 pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeFilter === filter
                    ? "bg-purple-700 text-white"
                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Interview List */}
        <div className="mb-5 flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#24005A]">
            Your Interviews
          </h2>
          <span className="text-sm text-gray-500">
            {filteredInterviews.length} results
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {filteredInterviews.map((interview) => {
            const StatusIcon = statusIcons[interview.status];

            return (
              <div
                key={interview.id}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition border border-purple-50"
              >

                <div className="flex justify-between items-start gap-3 mb-4">

                  <div className="flex gap-3">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-lg">
                      {interview.company.charAt(0)}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {interview.company}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {interview.role}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles[interview.status]}`}
                  >
                    <StatusIcon size={14} />
                    {interview.status}
                  </span>

                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-100">

                  <InfoItem
                    icon={CalendarDays}
                    label="Interview Date"
                    value={interview.date}
                  />

                  <InfoItem
                    icon={Clock}
                    label="Interview Time"
                    value={interview.time}
                  />

                  <InfoItem
                    icon={Video}
                    label="Interview Type"
                    value={interview.type}
                  />

                  <InfoItem
                    icon={MapPin}
                    label="Interview Mode"
                    value={interview.mode}
                  />

                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Building2 size={16} />
                    {interview.location}
                  </div>

                  <button
                    onClick={() => setSelectedInterview(interview)}
                    className="flex items-center gap-1 text-purple-700 font-semibold text-sm hover:text-purple-900"
                  >
                    View Details
                    <ChevronRight size={17} />
                  </button>
                </div>

              </div>
            );
          })}

        </div>

        {filteredInterviews.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <CalendarDays
              size={45}
              className="mx-auto text-purple-300 mb-3"
            />
            <h3 className="font-bold text-gray-800 text-lg">
              No interviews found
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Try changing your search or filter.
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Interview Details Modal */}
      {selectedInterview && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-[#24005A]">
                Interview Details
              </h2>
              <button
                onClick={() => setSelectedInterview(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl mb-5">
              <h3 className="font-bold text-lg text-purple-900">
                {selectedInterview.company}
              </h3>
              <p className="text-sm text-purple-700">
                {selectedInterview.role}
              </p>
            </div>

            <div className="space-y-4">

              <InfoItem
                icon={CalendarDays}
                label="Date"
                value={selectedInterview.date}
              />

              <InfoItem
                icon={Clock}
                label="Time"
                value={selectedInterview.time}
              />

              <InfoItem
                icon={FileText}
                label="Interview Round"
                value={selectedInterview.type}
              />

              <InfoItem
                icon={UserRound}
                label="Interviewer"
                value={selectedInterview.interviewer}
              />

              <InfoItem
                icon={MapPin}
                label="Location"
                value={selectedInterview.location}
              />

              <div>
                <p className="text-xs text-gray-500 mb-1">Description</p>
                <p className="text-sm text-gray-700">
                  {selectedInterview.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-2">Current Status</p>
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusStyles[selectedInterview.status]}`}
                >
                  {selectedInterview.status}
                </span>
              </div>

            </div>

            <button
              onClick={() => setSelectedInterview(null)}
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
    blue: "bg-blue-100 text-blue-700",
    yellow: "bg-yellow-100 text-yellow-700",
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

/* Information Row */
function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={17} className="text-purple-600 mt-0.5 shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-medium text-gray-700 break-words">
          {value}
        </p>
      </div>
    </div>
  );
}
