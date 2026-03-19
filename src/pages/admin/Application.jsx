import React, { useState } from 'react';
import {
  FaEnvelope,
  FaFileAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaFilter
} from "react-icons/fa";
import { useGetAllApplicationsQuery } from '../../utils/adminAPI';

const Applications = () => {
  const [filter, setFilter] = useState("all");

  const { data } = useGetAllApplicationsQuery();
  const totalApplications = data?.data || [];

  const filteredApplications = totalApplications.filter(application => {
    if (filter === "all") return true;
    return application.status === filter;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <FaCheckCircle className="text-green-500" />;
      case "rejected":
        return <FaTimesCircle className="text-red-500" />;
      case "pending":
        return <FaClock className="text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "accepted":
        return "Accepted";
      case "rejected":
        return "Rejected";
      case "pending":
        return "Under Review";
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Job Applications</h1>
          <p className="text-xl text-gray-600">Manage all job applications in one place</p>
        </div>

        {/* Status Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaFilter className="text-indigo-500" /> Filter by Status
            </h2>
            <div className="text-sm text-gray-500">
              Showing {filteredApplications.length} of {totalApplications.length} applications
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${filter === "all"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              All Applications
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${filter === "pending"
                ? "bg-yellow-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              <FaClock className="text-yellow-500" /> Under Review
            </button>
            <button
              onClick={() => setFilter("accepted")}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${filter === "accepted"
                ? "bg-green-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              <FaCheckCircle className="text-green-500" /> Accepted
            </button>
            <button
              onClick={() => setFilter("rejected")}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${filter === "rejected"
                ? "bg-red-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              <FaTimesCircle className="text-red-500" /> Rejected
            </button>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {filteredApplications.length > 0 ? (
            filteredApplications.map(application => (
              <div key={application._id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={application.seeker?.avatar}
                      alt={application.seeker?.username}
                      className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{application.seeker?.username}</h3>
                      <p className="text-gray-600 flex items-center gap-2 mt-1">
                        <FaEnvelope className="text-indigo-500" />
                        {application.seeker?.email}
                      </p>
                      <p className="text-md text-indigo-600 font-medium mt-2">
                        Applied for: <span className="font-semibold">{application.job?.title}</span>
                      </p>
                    </div>
                  </div>
                  <div className={`mt-4 md:mt-0 px-4 py-2 rounded-full flex items-center gap-2 ${application.status === "accepted" ? "bg-green-100 text-green-800" :
                    application.status === "rejected" ? "bg-red-100 text-red-800" :
                      "bg-yellow-100 text-yellow-800"
                    }`}>
                    {getStatusIcon(application.status)}
                    <span className="font-medium">{getStatusText(application.status)}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {application.seeker?.skills?.length > 0 ? (
                      application.seeker.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                        No skills added yet
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Applied on:</span>
                    <span className="font-medium">{formatDate(application.createdAt)}</span>
                  </div>

                  <div className="flex items-center gap-3 mt-4 md:mt-0">
                    <a
                      href={application.seeker?.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition"
                    >
                      <FaFileAlt /> View Resume
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                <FaFilter className="text-gray-400 text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No applications found</h3>
              <p className="text-gray-600">
                {filter === "all"
                  ? "There are no applications to display."
                  : `There are no applications with status: ${getStatusText(filter)}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Applications;