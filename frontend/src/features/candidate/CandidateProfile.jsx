
import React, { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  Pencil,
  Save,
  X,
  Upload,
  FileText,
  Link,
  Code2,
  Globe,
  Plus,
  Trash2,
  Camera,
  CheckCircle,
  Award
} from "lucide-react";

import Sidebar from "../../components/Sidebar";

export default function CandidateProfile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    phone: "+91 9876543210",
    location: "Amritsar, Punjab, India",
    headline: "Frontend Developer | React.js Developer",
    education: "B.Tech Computer Science",
    university: "Guru Nanak Dev University",
    experience: "Fresher",
    about:
      "Passionate frontend developer interested in building modern, responsive and user-friendly web applications. Skilled in React.js, JavaScript and Tailwind CSS.",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-profile",
    portfolio: "https://yourportfolio.com"
  });

  const [skills, setSkills] = useState([
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "Git"
  ]);

  const [newSkill, setNewSkill] = useState("");

  const [resumeName, setResumeName] = useState(
    "Priya_Sharma_Resume.pdf"
  );

  const [education, setEducation] = useState([
    {
      degree: "B.Tech Computer Science",
      college: "Guru Nanak Dev University",
      year: "2022 - 2026",
      score: "8.5 CGPA"
    }
  ]);

  const [experiences, setExperiences] = useState([
    {
      role: "Frontend Developer Intern",
      company: "Tech Solutions",
      duration: "Jan 2025 - Jun 2025",
      description:
        "Worked on responsive web applications using React.js and Tailwind CSS."
    }
  ]);

  const updateProfile = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const addSkill = () => {
    const skill = newSkill.trim();

    if (skill && !skills.some(
      (item) => item.toLowerCase() === skill.toLowerCase()
    )) {
      setSkills((prev) => [...prev, skill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    );
  };

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOC or DOCX file.");
      return;
    }

    setResumeName(file.name);
    alert("Resume selected successfully!");
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        degree: "New Degree",
        college: "College Name",
        year: "Year",
        score: "Score"
      }
    ]);
  };

  const removeEducation = (index) => {
    setEducation((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const addExperience = () => {
    setExperiences((prev) => [
      ...prev,
      {
        role: "New Position",
        company: "Company Name",
        duration: "Duration",
        description: "Add your responsibilities here."
      }
    ]);
  };

  const removeExperience = (index) => {
    setExperiences((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const saveProfile = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const inputClass =
    "w-full rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

  const sectionClass =
    "rounded-2xl border border-purple-100 bg-white p-6 shadow-sm";

  return (
    <div className="flex min-h-screen bg-[#F5F0FF]">
      <Sidebar />

      <main className="min-w-0 flex-1 p-4 md:p-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-purple-600">
              Candidate Dashboard / Profile
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              My Profile
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your personal information and professional details.
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-800"
            >
              <Pencil size={17} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 font-semibold text-gray-600"
              >
                <X size={17} />
                Cancel
              </button>

              <button
                onClick={saveProfile}
                className="flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Profile Overview */}
        <section className={`${sectionClass} mb-6`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
              <UserRound size={48} />

              <button className="absolute bottom-0 right-0 rounded-full bg-purple-700 p-2 text-white">
                <Camera size={15} />
              </button>
            </div>

            <div className="flex-1">
              {isEditing ? (
                <input
                  className={inputClass}
                  value={profile.name}
                  onChange={(e) =>
                    updateProfile("name", e.target.value)
                  }
                />
              ) : (
                <h2 className="text-2xl font-bold text-gray-900">
                  {profile.name}
                </h2>
              )}

              {isEditing ? (
                <input
                  className={`${inputClass} mt-2`}
                  value={profile.headline}
                  onChange={(e) =>
                    updateProfile("headline", e.target.value)
                  }
                />
              ) : (
                <p className="mt-1 text-gray-600">
                  {profile.headline}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={15} />
                  {profile.location}
                </span>

                <span className="flex items-center gap-1">
                  <BriefcaseBusiness size={15} />
                  {profile.experience}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-purple-50 p-5 text-center">
              <div className="text-3xl font-bold text-purple-700">
                90%
              </div>
              <p className="mt-1 text-sm font-medium text-gray-600">
                Profile Strength
              </p>
              <div className="mt-3 h-2 w-32 overflow-hidden rounded-full bg-purple-200">
                <div className="h-full w-[90%] rounded-full bg-purple-600" />
              </div>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <UserRound size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Personal Information
              </h2>
              <p className="text-sm text-gray-500">
                Your basic contact details
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                label: "Full Name",
                field: "name",
                icon: UserRound
              },
              {
                label: "Email Address",
                field: "email",
                icon: Mail
              },
              {
                label: "Phone Number",
                field: "phone",
                icon: Phone
              },
              {
                label: "Location",
                field: "location",
                icon: MapPin
              }
            ].map(({ label, field, icon: Icon }) => (
              <div key={field}>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  {label}
                </label>

                {isEditing ? (
                  <input
                    className={inputClass}
                    value={profile[field]}
                    onChange={(e) =>
                      updateProfile(field, e.target.value)
                    }
                  />
                ) : (
                  <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
                    <Icon size={18} className="text-purple-600" />
                    {profile[field]}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              About Me
            </label>

            {isEditing ? (
              <textarea
                rows={4}
                className={inputClass}
                value={profile.about}
                onChange={(e) =>
                  updateProfile("about", e.target.value)
                }
              />
            ) : (
              <p className="rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-600">
                {profile.about}
              </p>
            )}
          </div>
        </section>

        {/* Skills */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <Code size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Skills & Expertise
              </h2>
              <p className="text-sm text-gray-500">
                Your technical and professional skills
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700"
              >
                {skill}

                {isEditing && (
                  <button
                    onClick={() => removeSkill(skill)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditing && (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                className={inputClass}
                placeholder="Enter a new skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addSkill();
                }}
              />

              <button
                onClick={addSkill}
                className="flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800"
              >
                <Plus size={17} />
                Add Skill
              </button>
            </div>
          )}
        </section>

        {/* Education */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <GraduationCap size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Education
                </h2>
                <p className="text-sm text-gray-500">
                  Your academic background
                </p>
              </div>
            </div>

            {isEditing && (
              <button
                onClick={addEducation}
                className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-700"
              >
                <Plus size={16} />
                Add
              </button>
            )}
          </div>

          <div className="space-y-4">
            {education.map((item, index) => (
              <div
                key={index}
                className="relative rounded-xl border border-purple-100 bg-purple-50/50 p-5"
              >
                {isEditing ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {["degree", "college", "year", "score"].map(
                      (field) => (
                        <input
                          key={field}
                          className={inputClass}
                          placeholder={field}
                          value={item[field]}
                          onChange={(e) =>
                            setEducation((prev) =>
                              prev.map((edu, i) =>
                                i === index
                                  ? {
                                      ...edu,
                                      [field]: e.target.value
                                    }
                                  : edu
                              )
                            )
                          }
                        />
                      )
                    )}
                  </div>
                ) : (
                  <>
                    <h3 className="font-bold text-gray-900">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.college}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-purple-700">
                      <span>{item.year}</span>
                      <span>{item.score}</span>
                    </div>
                  </>
                )}

                {isEditing && (
                  <button
                    onClick={() => removeEducation(index)}
                    className="mt-3 flex items-center gap-1 text-sm text-red-500"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                <BriefcaseBusiness size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Work Experience
                </h2>
                <p className="text-sm text-gray-500">
                  Your professional experience
                </p>
              </div>
            </div>

            {isEditing && (
              <button
                onClick={addExperience}
                className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-700"
              >
                <Plus size={16} />
                Add
              </button>
            )}
          </div>

          <div className="space-y-4">
            {experiences.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-purple-100 p-5"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    {["role", "company", "duration"].map(
                      (field) => (
                        <input
                          key={field}
                          className={inputClass}
                          placeholder={field}
                          value={item[field]}
                          onChange={(e) =>
                            setExperiences((prev) =>
                              prev.map((exp, i) =>
                                i === index
                                  ? {
                                      ...exp,
                                      [field]: e.target.value
                                    }
                                  : exp
                              )
                            )
                          }
                        />
                      )
                    )}

                    <textarea
                      rows={3}
                      className={inputClass}
                      value={item.description}
                      onChange={(e) =>
                        setExperiences((prev) =>
                          prev.map((exp, i) =>
                            i === index
                              ? {
                                  ...exp,
                                  description: e.target.value
                                }
                              : exp
                          )
                        )
                      }
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="font-bold text-gray-900">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-purple-700">
                      {item.company}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.duration}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>
                  </>
                )}

                {isEditing && (
                  <button
                    onClick={() => removeExperience(index)}
                    className="mt-3 flex items-center gap-1 text-sm text-red-500"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <FileText size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Resume
              </h2>
              <p className="text-sm text-gray-500">
                Upload and manage your resume
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-dashed border-purple-300 bg-purple-50/50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-purple-700">
                <FileText size={25} />
              </div>

              <div>
                <p className="font-semibold text-gray-800">
                  {resumeName}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Selected resume
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-800">
              <Upload size={17} />
              Upload Resume

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleResumeUpload}
              />
            </label>
          </div>
        </section>

        {/* Social Links */}
        <section className={`${sectionClass} mb-6`}>
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <Globe size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Social Links & Portfolio
              </h2>
              <p className="text-sm text-gray-500">
                Add your professional profiles
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                label: "LinkedIn",
                field: "linkedin",
                icon: Link
              },
              {
                label: "GitHub",
                field: "github",
                icon: Code2
              },
              {
                label: "Portfolio",
                field: "portfolio",
                icon: Globe
              }
            ].map(({ label, field, icon: Icon }) => (
              <div key={field}>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  {label}
                </label>

                {isEditing ? (
                  <input
                    className={inputClass}
                    value={profile[field]}
                    onChange={(e) =>
                      updateProfile(field, e.target.value)
                    }
                    placeholder={`Enter ${label} URL`}
                  />
                ) : (
                  <a
                    href={profile[field]}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 break-all rounded-xl bg-gray-50 p-3 text-sm text-purple-700 hover:bg-purple-50"
                  >
                    <Icon size={17} className="shrink-0" />
                    {profile[field]}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Save Button */}
        {isEditing && (
          <div className="flex justify-end">
            <button
              onClick={saveProfile}
              className="flex items-center gap-2 rounded-xl bg-purple-700 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-200 hover:bg-purple-800"
            >
              <CheckCircle size={18} />
              Save Profile
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-gray-400">
          CareerAI © 2026. Build your future with AI.
        </p>
      </main>
    </div>
  );
}
