import { useState, useEffect } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
  FaFilter,
  FaBuilding,
} from "react-icons/fa";
import { useGetAllJobsQuery } from "../../utils/jobAPI";
import Loader from "../../componets/Loader";
import { Link, useNavigate } from "react-router-dom";
import { useApplyJobMutation, useSeekerApplicationQuery } from "../../utils/applicationAPI";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

const JobList = () => {
  const [applied, setApplied] = useState([]);
  const [appliedLoading, setAppliedLoading] = useState(false);

  const [applyJob, { isSuccess: applySuccess }] = useApplyJobMutation();
  const { data: applications, refetch, isLoading: applicationsLoading } = useSeekerApplicationQuery();
  const user = useSelector((state) => state.authSlice.user);
  const { data, isLoading } = useGetAllJobsQuery();
  const jobs = data?.data || [];
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "seeker") {
      setApplied([]);
    } else {
      refetch();
    }
  }, [user, refetch]);

  useEffect(() => {
    if (applications && user && user.role === "seeker") {
      setApplied(applications.data || []);
    } else {
      setApplied([]);
    }
  }, [applications, user]);

  useEffect(() => {
    if (applySuccess) {
      refetch();
      setAppliedLoading(false);
    }
  }, [applySuccess, refetch]);

  const isApplied = (jobId) => {
    return Array.isArray(applied) && applied.some((app) => app.job._id === jobId);
  };


  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    minSalary: "",
    jobTime: "",
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const filteredJobs = jobs.filter((job) => {
    const jobTitle = job.title?.toLowerCase() || "";
    const jobLocation = job.location?.toLowerCase() || "";

    const jobMinSalary =
      typeof job.salary === "object"
        ? job.salary.min
        : parseInt(job.salary?.replace(/\D/g, ""), 10);

    const minSalaryFilter = filters.minSalary ? parseInt(filters.minSalary, 10) : 0;

    return (
      jobTitle.includes(filters.search.toLowerCase()) &&
      jobLocation.includes(filters.location.toLowerCase()) &&
      (filters.jobTime === "" || job.time === filters.jobTime) &&
      (!filters.minSalary || jobMinSalary >= minSalaryFilter)
    );
  });

  const handelApply = async (jobId) => {
    if (user) {
      try {
        const res = await applyJob(jobId).unwrap(); 
        Swal.fire({
          icon: "success",
          title: "Application Submitted",
          text: res.message || "You have successfully applied for this job!",
        });
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to apply for job. Please try again.",
        });
      }
    } else {
      navigate("/login");
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Find Your Dream Job</h1>
          <p className="text-xl text-gray-600">
            Browse through thousands of job listings and find the perfect match for your skills
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Job title, keywords, or company"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
            >
              <FaFilter /> Filters
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    value={filters.location}
                    onChange={handleFilterChange}
                    placeholder="City, state, or remote"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Salary</label>
                <div className="relative">
                  <FaMoneyBillWave className="absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="number"
                    name="minSalary"
                    value={filters.minSalary}
                    onChange={handleFilterChange}
                    placeholder="Minimum salary"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Time</label>
                <select
                  name="jobTime"
                  value={filters.jobTime}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">All Types</option>
                  <option value="fulltime">Full-time</option>
                  <option value="parttime">Part-time</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job._id || job.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full"
              >
                {/* Company Header */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 flex items-center">
                  <div className="w-14 h-14 rounded-lg bg-white shadow-sm flex items-center justify-center mr-4 overflow-hidden">
                    {job.company.logo ? (
                      <img src={job.company.logo} alt={job.company} className="w-full h-full object-contain" />
                    ) : (
                      <FaBuilding className="text-indigo-500 text-xl" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">{job.title}</h2>
                    <p className="text-gray-600">{job.company.name}</p>
                  </div>
                </div>

                {/* Job Details */}
                <div className="p-4 flex-grow">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <FaMapMarkerAlt className="mr-1 flex-shrink-0" />
                    <span className="line-clamp-1 mr-4">{job.location}</span>
                    <FaClock className="mr-1 flex-shrink-0" />
                    <span>{new Date(job.createdAt).toLocaleDateString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between items-center mb-3">
                    <span className="text-indigo-600 font-semibold">
                      {typeof job.salary === "object"
                        ? `$${job.salary.min} - $${job.salary.max}`
                        : job.salary}
                    </span>
                    <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                      {job.time}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4 text-sm line-clamp-2">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skillsRequired?.map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <Link to={`/job-details/${job._id}`}>
                      <button className="text-indigo-600 font-medium hover:text-indigo-800 transition text-sm">
                        View Details
                      </button>
                    </Link>
                    {isApplied(job._id) ? (
                      <button
                        onClick={() => handelApply(jobId)}
                        disabled={applied || appliedLoading}
                        className={` bg-gray-600 hover:bg-gray-700 cursor-not-allowed font-medium  shadow-md w-full md:w-auto px-4 py-2  text-white rounded-lg transition text-sm `}
                      >
                        Already Applied
                      </button>
                    ) : (
                      <button
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm"
                        onClick={() => handelApply(job._id)}
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-md p-8 text-center col-span-full">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No jobs found</h3>
              <p className="text-gray-600">Try adjusting your search filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobList;