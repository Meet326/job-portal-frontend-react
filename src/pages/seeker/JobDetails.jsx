import { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
  FaBuilding,
  FaCalendarAlt,
  FaArrowLeft,
  FaChevronDown,
  FaChevronUp,
  FaExternalLinkAlt
} from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useGetJobByIdQuery } from "../../utils/jobAPI";
import Loader from "../../componets/Loader";
import { useApplyJobMutation, useSeekerApplicationQuery } from "../../utils/applicationAPI";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

const JobDetails = () => {

  const { jobId } = useParams();
  const [expandedSection, setExpandedSection] = useState("description");

  const [applied, setApplied] = useState(false)
  const [applyJob, { isSuccess: applySuccess }] = useApplyJobMutation();
  const { data: appliedJob, isLoading: appliedLoading, refetch } = useSeekerApplicationQuery();
  const apps = Array.isArray(appliedJob) ? appliedJob : appliedJob?.data || [];
  const user = useSelector((state) => state.authSlice.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "seeker") {
      setApplied(false);
      return;
    }

    refetch();
  }, [user, refetch]);

  useEffect(() => {
    if (!user || user.role !== "seeker") {
      setApplied(false);
      return;
    }

    if (apps.some((jobApp) => jobApp.job._id === jobId)) {
      setApplied(true);
    } else {
      setApplied(false);
    }
  }, [appliedJob, jobId, user]);

  useEffect(() => {
    if (applySuccess) {
      refetch();
    }
  }, [applySuccess, refetch]);


  const { data, isLoading } = useGetJobByIdQuery(jobId);
  const job = data?.data || {}

  const toggleSection = (section) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatSalary = (min, max) => {
    return `$${min.toLocaleString()} - $${max.toLocaleString()} per month`;
  };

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
  }

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 pt-20 pb-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Back Navigation */}
        <Link to={"/joblist"}>
          <button className="flex items-center text-indigo-600 font-medium mb-6 hover:text-indigo-800 transition" >
            <FaArrowLeft className="mr-2" />
            Back to Jobs
          </button>
        </Link>

        {/* Main Job Card */}
        <div className="bg-white shadow-xl rounded-2xl p-6 md:p-8 border border-gray-100 mb-6">
          {/* Job Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
              <div className="flex items-center text-lg text-gray-600 mb-2">
                <FaBuilding className="text-indigo-500 mr-2" />
                <span className="mr-4">{job.company.name}</span>
                <FaMapMarkerAlt className="text-indigo-500 mr-2" />
                <span>{job.location}</span>
              </div>
            </div>
          </div>

          {/* Job Meta Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg flex items-center">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaMoneyBillWave className="text-indigo-600 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Salary</p>
                <p className="font-semibold text-gray-800">{formatSalary(job.salary.min, job.salary.max)}</p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex items-center">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaClock className="text-indigo-600 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Job Type</p>
                <p className="font-semibold text-gray-800 capitalize">{job.time}</p>
              </div>
            </div>
          </div>

          {/* Expandable Sections */}
          <div className="space-y-4">
            {/* Job Description */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 transition"
                onClick={() => toggleSection("description")}
              >
                <h2 className="text-xl font-semibold text-gray-800">Job Description</h2>
                {expandedSection === "description" ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {expandedSection === "description" && (
                <div className="p-4 bg-white border-t border-gray-200">
                  <div className="prose max-w-none text-gray-700">
                    {job.description.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Skills Required */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 transition"
                onClick={() => toggleSection("skills")}
              >
                <h2 className="text-xl font-semibold text-gray-800">Skills Required</h2>
                {expandedSection === "skills" ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {expandedSection === "skills" && (
                <div className="p-4 bg-white border-t border-gray-200">
                  <div className="flex flex-wrap gap-3">
                    {job.skillsRequired.map((skill, index) => (
                      <span key={index} className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Company Info */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 transition"
                onClick={() => toggleSection("company")}
              >
                <h2 className="text-xl font-semibold text-gray-800">About Company</h2>
                {expandedSection === "company" ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {expandedSection === "company" && (
                <div className="p-4 bg-white border-t border-gray-200">
                  <div className="flex items-start gap-4 mb-4">
                    <img src={job.company.logo} alt={job.company.name} className="w-16 h-16 rounded-lg object-contain" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{job.company.name}</h3>
                      <p className="text-gray-600">{job.company.industry}</p>
                      <a href={job.company.website} target="_blank" rel="noopener noreferrer" className="text-indigo-600 flex items-center gap-1 mt-1">
                        Visit website <FaExternalLinkAlt size={12} />
                      </a>
                    </div>
                  </div>
                  <p className="text-gray-700">{job.company.description}</p>
                  <div className="flex items-center text-gray-600 mt-3">
                    <FaMapMarkerAlt className="mr-2 text-indigo-500" />
                    {job.company.location}
                  </div>
                </div>
              )}
            </div>

            {/* Job Poster Info */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 transition"
                onClick={() => toggleSection("poster")}
              >
                <h2 className="text-xl font-semibold text-gray-800">About the Hiring Manager</h2>
                {expandedSection === "poster" ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {expandedSection === "poster" && (
                <div className="p-4 bg-white border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    <img src={job.postedBy.avatar} alt={job.postedBy.username} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{job.postedBy.username}</h3>
                      <p className="text-gray-600">Hiring Manager at {job.company.name}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Posted Date */}
          <div className="flex items-center text-gray-500 mt-6">
            <FaCalendarAlt className="mr-2" />
            <span>Posted on {formatDate(job.createdAt)}</span>
          </div>
        </div>

        {/* Apply Button Section */}
        <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100 sticky bottom-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold text-gray-800">Ready to apply?</h3>
              <p className="text-gray-600">Submit your application with just one click</p>
            </div>
            <button
              onClick={() => handelApply(jobId)}
              disabled={applied || appliedLoading}
              className={`px-8 py-3 text-white font-medium rounded-lg transition shadow-md w-full md:w-auto 
                ${applied
                  ? "bg-gray-600 hover:bg-gray-700 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
                } 
                `}
            >
              {applied ? "Already Applied" : appliedLoading ? "Applying" : "Apply Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;