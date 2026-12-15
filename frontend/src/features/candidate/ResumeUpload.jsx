
import React, { useRef, useState } from "react";
import {
  Upload,
  FileText,
  File,
  Download,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
  X,
  CloudUpload,
  UserRound,
  Bell,
  Sparkles,
  FileCheck,
} from "lucide-react";

import Sidebar from "../../components/Sidebar";

export default function ResumeUpload() {
  const fileInputRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const [resumeHistory, setResumeHistory] = useState([]);

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const handleFile = (file) => {
    setError("");

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 5 MB.");
      return;
    }

    const newResume = {
      id: Date.now(),
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2),
      type: file.type,
      file,
      uploadedAt: new Date().toLocaleDateString(),
    };

    setResume(newResume);

    setResumeHistory((previous) => [
      newResume,
      ...previous.filter((item) => item.name !== file.name),
    ]);
  };

  const handleInputChange = (event) => {
    handleFile(event.target.files[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  const deleteResume = (id) => {
    setResumeHistory((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (resume?.id === id) {
      setResume(null);
    }
  };

  const downloadResume = (item) => {
    const url = URL.createObjectURL(item.file);
    const link = document.createElement("a");

    link.href = url;
    link.download = item.name;
    link.click();

    URL.revokeObjectURL(url);
  };

  const openResume = (item) => {
    const url = URL.createObjectURL(item.file);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#24005A]">
              Resume Upload
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Upload and manage your professional resume.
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
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-purple-200 text-sm font-semibold mb-3">
                <Sparkles size={17} />
                CAREER PROFILE
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Make Your First Impression Count!
              </h2>

              <p className="text-purple-100 text-sm max-w-xl leading-6">
                Upload your latest resume to showcase your skills,
                education and professional experience to recruiters.
              </p>
            </div>

            <FileCheck
              size={80}
              className="hidden md:block text-purple-200 opacity-80"
            />
          </div>
        </div>

        {/* Upload Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2">

            <div className="bg-white rounded-2xl p-6 shadow-sm">

              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#24005A]">
                  Upload Your Resume
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Select a resume from your device.
                </p>
              </div>

              {/* Drag and Drop */}
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 md:p-12 text-center cursor-pointer transition ${
                  dragging
                    ? "border-purple-600 bg-purple-100"
                    : "border-purple-200 bg-purple-50 hover:bg-purple-100"
                }`}
              >
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CloudUpload size={38} className="text-purple-700" />
                </div>

                <h3 className="text-lg font-bold text-gray-800">
                  Drag and Drop Your Resume
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  or click below to browse your files
                </p>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
                >
                  <Upload size={18} />
                  Choose File
                </button>

                <p className="text-xs text-gray-400 mt-5">
                  Supported formats: PDF, DOC, DOCX | Maximum size: 5 MB
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleInputChange}
                  className="hidden"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-600 flex items-center gap-2 text-sm">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {/* Current Resume */}
              {resume && (
                <div className="mt-6 border border-green-200 bg-green-50 rounded-xl p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-3 bg-green-100 rounded-xl text-green-700">
                        <FileText size={25} />
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 truncate">
                          {resume.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {resume.size} MB · Uploaded {resume.uploadedAt}
                        </p>
                      </div>
                    </div>

                    <CheckCircle2
                      size={23}
                      className="text-green-600 shrink-0"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 mt-4">
                    <button
                      onClick={() => setShowPreview(true)}
                      className="flex items-center gap-2 text-sm text-purple-700 font-semibold"
                    >
                      <Eye size={17} />
                      Preview
                    </button>

                    <button
                      onClick={() => downloadResume(resume)}
                      className="flex items-center gap-2 text-sm text-purple-700 font-semibold"
                    >
                      <Download size={17} />
                      Download
                    </button>

                    <button
                      onClick={() => deleteResume(resume.id)}
                      className="flex items-center gap-2 text-sm text-red-600 font-semibold"
                    >
                      <Trash2 size={17} />
                      Delete
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Resume History */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">

              <h2 className="text-xl font-bold text-[#24005A] mb-5">
                Resume History
              </h2>

              {resumeHistory.length === 0 ? (
                <div className="text-center py-8">
                  <File size={40} className="mx-auto text-purple-200 mb-3" />
                  <p className="text-gray-500 text-sm">
                    No resume uploaded yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {resumeHistory.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-100 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-3 bg-purple-100 rounded-xl text-purple-700">
                          <FileText size={23} />
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-gray-800 text-sm truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {item.size} MB · {item.uploadedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openResume(item)}
                          className="text-purple-700 hover:text-purple-900"
                          title="Preview"
                        >
                          <Eye size={19} />
                        </button>

                        <button
                          onClick={() => downloadResume(item)}
                          className="text-purple-700 hover:text-purple-900"
                          title="Download"
                        >
                          <Download size={19} />
                        </button>

                        <button
                          onClick={() => deleteResume(item.id)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

          {/* Right Side Information */}
          <div className="space-y-6">

            {/* Upload Tips */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-[#24005A] text-lg mb-5">
                Resume Tips
              </h3>

              <div className="space-y-4">
                {[
                  "Keep your resume clear and professional.",
                  "Highlight your technical and soft skills.",
                  "Include your education and projects.",
                  "Use relevant keywords for your target role.",
                  "Check spelling and grammar before uploading.",
                ].map((tip, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-green-500 shrink-0 mt-0.5"
                    />
                    <p className="text-sm text-gray-600 leading-5">
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Formats */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-[#24005A] text-lg mb-4">
                File Requirements
              </h3>

              <div className="space-y-3">
                <Requirement label="PDF format" />
                <Requirement label="DOC format" />
                <Requirement label="DOCX format" />
                <Requirement label="Maximum 5 MB" />
              </div>
            </div>

            {/* AI Resume Card */}
            <div className="bg-gradient-to-br from-[#24005A] to-[#6D28D9] rounded-2xl p-6 text-white">
              <Sparkles size={28} className="text-purple-200 mb-4" />

              <h3 className="font-bold text-lg mb-2">
                AI Resume Analysis
              </h3>

              <p className="text-sm text-purple-100 leading-6 mb-4">
                Analyze your resume to identify skills and areas
                where your profile can be improved.
              </p>

              <button
                disabled={!resume}
                onClick={() =>
                  alert("Connect your backend AI resume analyzer here.")
                }
                className="w-full bg-white text-purple-800 py-3 rounded-xl font-semibold text-sm hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Analyze My Resume
              </button>
            </div>

          </div>
        </div>

        <p className="text-center text-gray-400 text-xs mt-10">
          © 2026 CareerAI. All rights reserved.
        </p>

      </main>

      {/* Preview Modal */}
      {showPreview && resume && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">

            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-lg text-[#24005A]">
                Resume Details
              </h2>

              <button onClick={() => setShowPreview(false)}>
                <X size={22} />
              </button>
            </div>

            <div className="bg-purple-50 p-5 rounded-xl text-center">
              <FileText
                size={45}
                className="mx-auto text-purple-700 mb-3"
              />

              <h3 className="font-semibold text-gray-800 break-all">
                {resume.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {resume.size} MB
              </p>

              <button
                onClick={() => openResume(resume)}
                className="mt-5 bg-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Open Resume
              </button>
            </div>

            <button
              onClick={() => setShowPreview(false)}
              className="w-full mt-5 border border-gray-200 py-3 rounded-xl font-semibold text-gray-600"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

function Requirement({ label }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-600">
      <CheckCircle2 size={17} className="text-green-500" />
      {label}
    </div>
  );
}
