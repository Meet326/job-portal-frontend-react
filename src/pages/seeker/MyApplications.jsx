import { useState, useEffect } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaFilter,
  FaEye,
  FaEnvelope
} from "react-icons/fa";
import { useSeekerApplicationQuery } from "../../utils/applicationAPI";
import Loader from "../../componets/Loader";
import { Link } from "react-router-dom";

const MyApplications = () => {
  const [filter, setFilter] = useState("all");
  const [applications, setApplications] = useState([])

  const { data, isLoading } = useSeekerApplicationQuery();

  useEffect(() => {
    if (data) {
      setApplications(data.data)
    }
  }, [data])

  const filteredApplications = filter === "all"
    ? applications
    : applications.filter(app => app.status === filter);

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <FaCheckCircle className="text-green-500" />;
      case "rejected":
        return <FaTimesCircle className="text-red-500" />;
      case "pending":
        return <FaHourglassHalf className="text-yellow-500" />;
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

  const formatSalary = (min, max) => {
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Applications</h1>
          <p className="text-xl text-gray-600">Track the status of your job applications</p>
        </div>

        {/* Filters - Redesigned */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaFilter className="text-indigo-500" /> Filter by Status
            </h2>
            <div className="text-sm text-gray-500">
              Showing {filteredApplications.length} of {applications.length} applications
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
              <FaHourglassHalf className="text-yellow-500" /> Under Review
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

        {/* Applications List - Redesigned */}
        <div className="space-y-6">
          {filteredApplications.length > 0 ? (
            filteredApplications.map(application => (
              <div key={application.id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center">
                      <img
                        src={application.job.company?.logo || "https://via.placeholder.com/40"}
                        alt={application.job.company?.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100"
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800">{application.job.title}</h2>
                      <p className="text-gray-600 mb-2">{application.job.company.name}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mt-2">
                        <span className="flex items-center gap-1">
                          <FaMapMarkerAlt className="text-indigo-500" />
                          {application.job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaMoneyBillWave className="text-green-500" />
                          {formatSalary(application.job.salary.min, application.job.salary.max)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock className="text-yellow-500" />
                          {application.job.time}
                        </span>
                      </div>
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

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Applied on:</span>
                    <span className="font-medium">{formatDate(application.createdAt)}</span>
                    {application.status !== "pending" && (
                      <>
                        <span className="text-gray-400">• Updated on:</span>
                        <span className="font-medium">{formatDate(application.updatedAt)}</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-4 md:mt-0">
                    {application.status === "rejected" && (
                      <Link to={"/joblist"}>
                        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition">
                          <FaSearch className="text-indigo-600" /> Find Similar Jobs
                        </button>
                      </Link>
                    )}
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
              <p className="text-gray-600 mb-4">
                {filter === "all"
                  ? "You haven't applied to any jobs yet."
                  : `You don't have any ${filter} applications.`}
              </p>
              <Link to={"/joblist"}>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  Browse Jobs
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyApplications;