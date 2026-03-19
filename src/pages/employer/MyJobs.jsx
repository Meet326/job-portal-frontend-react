import { useEffect } from "react";
import {
  FaEdit,
  FaTrash,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { useDeleteJobMutation, useGetMyJobsQuery } from "../../utils/jobAPI";
import Loader from "../../componets/Loader";
import { useEmployerApplicationQuery } from "../../utils/applicationAPI";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const MyJobs = () => {

  const [deleteJob] = useDeleteJobMutation();

  const { data, isLoading, refetch } = useGetMyJobsQuery();
  const jobs = data?.data || [];
  const user = useSelector((state) => state.authSlice.user);

  const { data: application, refetch: applicationRefecth } = useEmployerApplicationQuery();
  const applications = application?.data || [];

  useEffect(() => {
    refetch();
    applicationRefecth();
  }, []);

  const handeldelete = async (id) => {
    if (user) {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            const res = await deleteJob(id).unwrap();
            refetch();
            Swal.fire({
              icon: "success",
              title: "Job Deleted",
              text: res.message || "Your job have been deteled successfully!",
            });
          } catch (err) {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: err?.data?.message || "Failed to delete job. Please try again.",
            });
          }
        }
      });
    }
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatSalary = (min, max) => {
    return `$${min.toLocaleString()} - $${max.toLocaleString()} per month`;
  };

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Job Postings</h1>
          <p className="text-xl text-gray-600">Manage your job listings and applications</p>
        </div>

        {/* Stats and Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-3xl font-bold text-indigo-600 mb-2">{jobs.length}</h3>
            <p className="text-gray-600">Total Jobs</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-600 mb-2">
              {applications.length}
            </h3>
            <p className="text-gray-600">Total Applicants</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <Link to={"/employer/post-job"}>
              <button className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Post New Job
              </button>
            </Link>
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-6">
          {jobs.length > 0 ? (
            jobs.map(job => (
              <div key={job._id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h2>
                    <p className="text-gray-600 mb-2">{job.company.name}</p>
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <FaMapMarkerAlt className="mr-1" />
                      <span className="mr-4">{job.location}</span>
                      <FaMoneyBillWave className="mr-1" />
                      <span className="mr-4">{formatSalary(job.salary.min, job.salary.max)}</span>
                      <FaClock className="mr-1" />
                      <span>{job.time}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-sm text-gray-500">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <span>Posted on {formatDate(job.createdAt)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link to={`/employer/edit-jobs/${job._id}`}>
                      <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition">
                        <FaEdit />
                      </button>
                    </Link>
                    <button
                      onClick={() => handeldelete(job._id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    >
                      <FaTrash />
                    </button>
                    <Link to={`/employer/applications/${job._id}`}>
                      <button className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-lg hover:bg-indigo-200 transition">
                        View Applicants
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-md p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No jobs found</h3>
              <p className="text-gray-600">You haven't posted any jobs yet.</p>
              <Link to={`/employer/post-job`}>
                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  Post Your First Job
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyJobs;