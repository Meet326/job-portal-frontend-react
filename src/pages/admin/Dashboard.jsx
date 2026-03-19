import { useState, useEffect } from "react";
import {
  FaUsers,
  FaBriefcase,
  FaChartLine,
} from "react-icons/fa";
import { useGetAllApplicationsQuery, useGetAllJobsQuery, useGetAllUsersQuery } from "../../utils/adminAPI";
import { Link } from "react-router-dom";

const Dashboard = () => {

  const [recentUser, setrecentUser] = useState([]);
  const [recentJobs, setrecentJobs] = useState([])

  const { data: user } = useGetAllUsersQuery();
  const totalUsers = user?.data || [];

  const { data: job } = useGetAllJobsQuery();
  const totalJobs = job?.data || [];

  const { data: application } = useGetAllApplicationsQuery();
  const totalApplications = application?.data || [];

  useEffect(() => {
    const sorted = [...totalUsers].sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    setrecentUser(sorted);
  }, [totalUsers]);

  useEffect(() => {
    const sorted = [...totalJobs].sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    setrecentJobs(sorted);
  }, [totalJobs])


  const stats = [
    {
      title: "Total Users",
      value: totalUsers.length,
      icon: <FaUsers className="text-4xl text-blue-500" />,
      color: "bg-blue-100"
    },
    {
      title: "Total Jobs",
      value: totalJobs.length,
      icon: <FaBriefcase className="text-4xl text-green-500" />,
      color: "bg-green-100"
    },
    {
      title: "Total Applications",
      value: totalApplications.length,
      icon: <FaChartLine className="text-4xl text-red-500" />,
      color: "bg-red-100"
    }
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-lg text-gray-600">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              {recentUser.slice(0, 7).map((user) => (
                <div key={user._id} className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-full mt-1">
                    <FaUsers className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      <span className="font-medium">{user.username}</span> Created Account
                    </p>
                    <p className="text-sm text-gray-500">{formatDate(user.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Job Postings */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Job Postings</h2>
            <div className="space-y-4">
              {recentJobs.slice(0,5).map((job) => (
                <div key={job._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-800">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{formatDate(job.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to={"/admin/users"} className="p-4 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-center">
              <button>
                <FaUsers className="mx-auto text-2xl mb-2" />
                <span>Manage Users</span>
              </button>
            </Link>
            <Link to={"/admin/jobs"} className="p-4 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-center">
              <button >
                <FaBriefcase className="mx-auto text-2xl mb-2" />
                <span>Manage Jobs</span>
              </button>
            </Link>
            <Link to={"/admin/application"} className="p-4 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-center">
              <button >
                <FaChartLine className="mx-auto text-2xl mb-2" />
                <span>View Applications</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;