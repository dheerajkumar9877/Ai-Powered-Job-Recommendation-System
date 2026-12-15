import React from "react";
import {
  Bell,
  Search,
  MapPin,
  BriefcaseBusiness,
  TrendingUp,
  FileText,
  Users,
  ArrowUpRight,
  Sparkles,
  Clock,
  Bookmark,
  ChevronRight
} from "lucide-react";

import Sidebar from "../../components/Sidebar";

const jobs = [
  {
    company: "Google",
    role: "Machine Learning Engineer",
    location: "Bengaluru",
    salary: "₹18–30 LPA",
    match: 95,
    logo: "G",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    company: "Microsoft",
    role: "Software Developer",
    location: "Hyderabad",
    salary: "₹15–25 LPA",
    match: 92,
    logo: "M",
    color: "text-sky-600",
    bg: "bg-sky-50"
  },
  {
    company: "Amazon",
    role: "Data Scientist",
    location: "Remote",
    salary: "₹14–22 LPA",
    match: 89,
    logo: "A",
    color: "text-orange-500",
    bg: "bg-orange-50"
  }
];

const stats = [
  {
    title: "Jobs Applied",
    value: "24",
    change: "+12%",
    icon: FileText
  },
  {
    title: "Profile Views",
    value: "156",
    change: "+18%",
    icon: Users
  },
  {
    title: "Interviews",
    value: "08",
    change: "+5%",
    icon: BriefcaseBusiness
  },
  {
    title: "Profile Strength",
    value: "90%",
    change: "+10%",
    icon: TrendingUp
  }
];

function Dashboard() {
  return (
    <div className="min-h-screen flex bg-[#F7F5FF]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-8">

        {/* Navbar */}
        <header className="flex flex-wrap justify-between
          items-center gap-4 mb-8">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold
              text-purple-950">
              Dashboard
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              Welcome back, Priya! Here's your career overview.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative bg-white p-3
              rounded-xl shadow-sm text-purple-700">
              <Bell size={21} />
              <span className="absolute top-2 right-2
                w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full
                bg-purple-200 flex items-center
                justify-center text-xl">
                👩🏻
              </div>
              <div className="hidden sm:block">
                <p className="font-semibold text-sm text-gray-800">
                  Priya Sharma
                </p>
                <p className="text-xs text-gray-500">
                  Candidate
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="relative overflow-hidden
          rounded-3xl p-7 md:p-10 mb-8 text-white
          bg-gradient-to-r from-[#351078]
          via-purple-700 to-violet-500">

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2
              bg-white/20 px-4 py-2 rounded-full text-sm">
              <Sparkles size={16} />
              AI Career Recommendations
            </div>

            <h2 className="text-3xl md:text-4xl
              font-bold mt-5 leading-tight">
              Build Your Future With CareerAI
            </h2>

            <p className="text-purple-100 mt-3 leading-7">
              Discover opportunities that match your
              skills, experience and career goals.
            </p>

            <button className="mt-6 bg-white
              text-purple-800 px-6 py-3 rounded-xl
              font-semibold hover:bg-purple-100
              transition">
              Explore Jobs <ArrowUpRight
                className="inline ml-2" size={18} />
            </button>
          </div>

          <div className="absolute right-10 top-10
            opacity-20 hidden lg:block">
            <BriefcaseBusiness size={180} />
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2
          xl:grid-cols-4 gap-5 mb-8">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.title}
                className="bg-white rounded-2xl p-5
                border border-purple-100 shadow-sm
                hover:shadow-md transition">

                <div className="flex justify-between
                  items-center">
                  <div className="p-3 bg-purple-100
                    text-purple-700 rounded-xl">
                    <Icon size={22} />
                  </div>

                  <span className="text-green-600
                    text-xs font-semibold">
                    {stat.change}
                  </span>
                </div>

                <h3 className="text-3xl font-bold
                  text-purple-950 mt-5">
                  {stat.value}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {stat.title}
                </p>
              </div>
            );
          })}
        </section>

        {/* Search Jobs */}
        <section className="bg-white p-5 rounded-2xl
          border border-purple-100 shadow-sm mb-8">

          <h2 className="font-bold text-lg
            text-purple-950 mb-4">
            Find Your Next Opportunity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3
            gap-3">

            <div className="flex items-center gap-3
              bg-purple-50 px-4 py-3 rounded-xl">
              <Search className="text-purple-600" size={20} />
              <input
                placeholder="Job title or keyword"
                className="bg-transparent outline-none
                w-full text-sm"
              />
            </div>

            <div className="flex items-center gap-3
              bg-purple-50 px-4 py-3 rounded-xl">
              <MapPin className="text-purple-600" size={20} />
              <input
                placeholder="Location"
                className="bg-transparent outline-none
                w-full text-sm"
              />
            </div>

            <button className="bg-purple-700 text-white
              rounded-xl py-3 font-semibold
              hover:bg-purple-800 transition">
              Search Jobs
            </button>
          </div>
        </section>

        {/* Recommended Jobs */}
        <section className="mb-8">

          <div className="flex justify-between
            items-center mb-5">
            <div>
              <h2 className="text-xl font-bold
                text-purple-950">
                Recommended Jobs
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Opportunities selected for your profile
              </p>
            </div>

            <button className="text-purple-700
              font-semibold text-sm">
              View All <ChevronRight
                className="inline" size={17} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3
            gap-5">

            {jobs.map((job) => (
              <div key={job.company}
                className="bg-white p-5 rounded-2xl
                border border-purple-100 shadow-sm
                hover:shadow-lg transition">

                <div className="flex justify-between
                  items-start">
                  <div className={`w-12 h-12 ${job.bg}
                    rounded-xl flex items-center
                    justify-center text-2xl font-bold
                    ${job.color}`}>
                    {job.logo}
                  </div>

                  <button className="text-gray-400
                    hover:text-purple-700">
                    <Bookmark size={20} />
                  </button>
                </div>

                <h3 className="font-bold text-purple-950
                  mt-5 text-lg">
                  {job.role}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {job.company}
                </p>

                <div className="space-y-2 mt-4
                  text-sm text-gray-500">
                  <p>
                    <MapPin size={16}
                      className="inline mr-2" />
                    {job.location}
                  </p>

                  <p>
                    <BriefcaseBusiness size={16}
                      className="inline mr-2" />
                    {job.salary}
                  </p>
                </div>

                <div className="bg-purple-50
                  rounded-xl p-3 mt-5">
                  <div className="flex justify-between
                    text-sm font-semibold mb-2">
                    <span className="text-purple-800">
                      AI Match Score
                    </span>
                    <span className="text-purple-700">
                      {job.match}%
                    </span>
                  </div>

                  <div className="h-2 bg-purple-200
                    rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-600
                      rounded-full"
                      style={{ width: `${job.match}%` }}
                    />
                  </div>
                </div>

                <button className="w-full mt-5
                  bg-purple-700 text-white py-3
                  rounded-xl font-semibold
                  hover:bg-purple-800 transition">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="bg-white rounded-2xl
          p-6 border border-purple-100 shadow-sm">

          <div className="flex justify-between
            items-center mb-5">
            <h2 className="text-xl font-bold
              text-purple-950">
              Recent Activity
            </h2>
            <Clock size={20}
              className="text-purple-600" />
          </div>

          <div className="space-y-5">

            {[
              ["Google", "Application submitted", "Today"],
              ["Microsoft", "Profile viewed", "Yesterday"],
              ["Amazon", "Application under review", "2 days ago"]
            ].map(([company, activity, time]) => (
              <div key={company}
                className="flex items-center
                justify-between gap-3">

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10
                    bg-purple-100 rounded-xl
                    flex items-center justify-center">
                    <BriefcaseBusiness
                      size={19}
                      className="text-purple-700"
                    />
                  </div>

                  <div>
                    <p className="font-semibold
                      text-sm text-gray-800">
                      {company}
                    </p>
                    <p className="text-xs
                      text-gray-500 mt-1">
                      {activity}
                    </p>
                  </div>
                </div>

                <span className="text-xs
                  text-gray-400 whitespace-nowrap">
                  {time}
                </span>
              </div>
            ))}

          </div>
        </section>

        <footer className="text-center text-gray-400
          text-xs mt-8">
          © 2026 CareerAI. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
