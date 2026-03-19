import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaBuilding,
  FaUserTie,
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useGetAllJobsQuery } from "../utils/jobAPI";
import { useSeekerApplicationQuery } from "../utils/applicationAPI";

const Home = () => {

  const user = useSelector((state) => state.authSlice.user);
  const [applied, setapplied] = useState([])

  const { data: applications, refetch } = useSeekerApplicationQuery();
  const { data, isLoading } = useGetAllJobsQuery();
  const featuredJobs = data?.data || [];

  useEffect(() => {
    if (!user || user.role !== "seeker") {
      setapplied([]);
    } else {
      refetch();
    }
  }, [user, refetch]);

  useEffect(() => {
    if (applications && user && user.role === "seeker") {
      setapplied(applications.data || []);
    } else {
      setapplied([]);
    }
  }, [applications, user]);

  const isApplied = (jobId) => {
    return Array.isArray(applied) && applied.some((app) => app.job._id === jobId);
  }

  const stats = [
    { icon: <FaBriefcase className="text-3xl" />, number: "10,000+", label: "Job Listings" },
    { icon: <FaBuilding className="text-3xl" />, number: "2,500+", label: "Companies" },
    { icon: <FaUserTie className="text-3xl" />, number: "50,000+", label: "Active Users" },
    { icon: <FaCheckCircle className="text-3xl" />, number: "15,000+", label: "Successful Matches" }
  ];

  const benefits = [
    {
      title: "Easy Job Search",
      description: "Find your dream job with our advanced search filters and personalized recommendations.",
      icon: "🔍"
    },
    {
      title: "Top Companies",
      description: "Get hired by the world's leading companies across various industries.",
      icon: "🏢"
    },
    {
      title: "Career Growth",
      description: "Access resources and opportunities to advance your career to the next level.",
      icon: "📈"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Simplified Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay opacity-10"></div>

        <div className="relative container mx-auto px-6 py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Hero content */}
            <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Find Your <span className="text-blue-300">Dream Job</span> Today
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl">
                Discover thousands of job opportunities from top companies around the world.
                Your next career move starts here.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {user ? (
                  <Link
                    to="/joblist"
                    className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg font-semibold text-white transition text-center shadow-lg"
                  >
                    Browse Jobs
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/joblist"
                      className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg font-semibold text-white transition text-center shadow-lg"
                    >
                      Browse Jobs
                    </Link>
                    <Link
                      to="/signup"
                      className="bg-white text-indigo-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition text-center shadow-lg border border-indigo-300"
                    >
                      Create Account
                    </Link>
                  </>
                )
                }
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-blue-200">
                <div className="flex items-center">
                  <FaCheckCircle className="mr-2 text-green-400" />
                  <span>15,000+ Successful Hires</span>
                </div>
                <div className="flex items-center">
                  <FaCheckCircle className="mr-2 text-green-400" />
                  <span>2,500+ Trusted Companies</span>
                </div>
              </div>
            </div>

            {/* Hero image/illustration */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
                    alt="Happy professional"
                    className="rounded-xl w-full max-w-md"
                  />
                </div>

                {/* Floating stats cards */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 w-40">
                  <div className="flex items-center">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      <FaCheckCircle className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">15K+</p>
                      <p className="text-xs text-gray-600">Hired</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 w-40">
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <FaBuilding className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">2.5K+</p>
                      <p className="text-xs text-gray-600">Companies</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" className="fill-current text-white">
            <path d="M1440,21.2101911 L1440,120 L0,120 L0,21.2101911 C120,35.0700637 240,42 360,42 C480,42 600,35.0700637 720,21.2101911 C808.32779,12.416393 874.573633,6.87702029 918.737528,4.59207306 C972.491685,1.8109458 1026.24584,0.420382166 1080,0.420382166 C1200,0.420382166 1320,7.35031847 1440,21.2101911 Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-md hover:shadow-lg transition">
                <div className="text-indigo-600 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</h2>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose JobPortal?</h2>
            <p className="text-xl text-gray-600">We provide the best platform for job seekers and employers to connect</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition text-center">
                <div className="text-4xl mb-6">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          {/* Header Section - Fixed centering */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 text-center md:text-left">
            <div className="mb-4 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Featured Jobs</h2>
              <p className="text-xl text-gray-600">Discover the latest opportunities from top companies</p>
            </div>
            <Link to="/joblist" className="hidden md:flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition">
              View All Jobs <FaArrowRight className="ml-2" />
            </Link>
          </div>

          {/* Jobs Grid - Fixed to span full width */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredJobs.length === 0 ? (
              <div className="col-span-full"> {/* This makes the no jobs message span all columns */}
                <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 text-center">
                  <div className="flex justify-center mb-4">
                    <FaBriefcase className="text-4xl text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No Jobs Found</h3>
                  <p className="text-gray-500">Check back later for new opportunities</p>
                </div>
              </div>
            ) : (featuredJobs.slice(0, 3).map(job => (
              <div key={job._id} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100 relative">
                <div className="flex items-start mb-4">
                  <img src={job.company.logo} alt={job.company} className="w-12 h-12 rounded-lg object-contain mr-4" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{job.title}</h3>
                    <p className="text-gray-600">{job.company.name}</p>
                  </div>
                </div>

                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <FaMapMarkerAlt className="mr-1" />
                  <span className="mr-4">{job.location}</span>
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs">{job.time}</span>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-indigo-600 font-semibold">{typeof job.salary === "object"
                    ? `$${job.salary.min} - $${job.salary.max}`
                    : job.salary}</span>
                  <span className="text-gray-500 text-sm">{new Date(job.createdAt).toLocaleDateString("en-IN")}</span>
                </div>
                {
                  isApplied(job._id) ? (
                    <button className="block w-full bg-gray-600 text-white text-center py-3 rounded-lg hover:bg-gray-700 transition cursor-not-allowed font-medium">
                      Already Applied
                    </button>
                  ) : (
                    <Link
                      to={`/job-details/${job._id}`}
                      className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg hover:bg-indigo-700 transition font-medium"
                    >
                      Apply Now
                    </Link>
                  )
                }
              </div>
            )))}
          </div>

          {/* Mobile View All Button */}
          <div className="text-center md:hidden">
            <Link to="/jobs" className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition">
              View All Jobs <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      < section className="py-20 bg-gradient-to-r from-indigo-700 to-purple-700 text-white" >
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to advance your career?</h2>
            <p className="text-xl mb-10">Join thousands of professionals who found their dream jobs through our platform</p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              {
                user ? (
                  <Link
                    to="/joblist"
                    className="bg-white text-indigo-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
                  >
                    Browse Jobs
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/signup"
                      className="bg-white text-indigo-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
                    >
                      Sign Up as Job Seeker
                    </Link>
                    <Link
                      to="/employer/signup"
                      className="bg-indigo-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-800 transition shadow-lg border border-indigo-700"
                    >
                      Sign Up as Employer
                    </Link>
                  </>
                )
              }

            </div>

            <div className="flex items-center justify-center text-indigo-200">
              <div className="flex items-center mr-6">
                <FaCheckCircle className="mr-2" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="mr-2" />
                <span>Free to get started</span>
              </div>
            </div>
          </div>
        </div >
      </section >
    </div >
  );
};

export default Home;