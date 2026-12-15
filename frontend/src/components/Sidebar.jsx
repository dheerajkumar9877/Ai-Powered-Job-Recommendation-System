import React from "react";
import {
  LayoutDashboard,
  Search,
  UserRound,
  FileText,
  Upload,
  Settings,
  LogOut,
  Bot
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Search Jobs", icon: Search },
  { name: "My Profile", icon: UserRound },
  { name: "Applications", icon: FileText },
  { name: "Upload Resume", icon: Upload },
  { name: "Settings", icon: Settings }
];

function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 min-h-screen bg-[#24005A] text-white p-5 flex-col shrink-0">

      {/* Logo */}
      <h1 className="text-xl font-bold mb-10">
        💼 AI Job System
      </h1>

      {/* Navigation */}
      <nav className="space-y-3">
        {navigation.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 p-3 rounded-xl transition ${
                index === 0
                  ? "bg-purple-600"
                  : "hover:bg-purple-800"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </a>
          );
        })}
      </nav>

      {/* AI Career Card */}
      <div className="mt-auto bg-purple-900 p-4 rounded-xl">
        <Bot size={35} className="mb-2" />

        <h3 className="font-bold">
          Smart Career
        </h3>

        <p className="text-sm text-purple-200 mt-1">
          Find your dream job with AI.
        </p>
      </div>

      {/* Logout */}
      <button className="flex gap-3 items-center p-3 mt-4 hover:bg-purple-800 rounded-xl transition">
        <LogOut size={20} />
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;
