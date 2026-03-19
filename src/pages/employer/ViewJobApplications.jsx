import { useState, useEffect } from "react";
import {
    FaEnvelope,
    FaFileAlt,
    FaFilter,
    FaCheckCircle,
    FaTimesCircle,
    FaClock,
    FaArrowLeft,
    FaBriefcase
} from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import { useGetAllAppllicationOfJobQuery, useUpdateStatusMutation } from "../../utils/applicationAPI";
import Loader from "../../componets/Loader";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

const ViewJobApplications = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [filter, setFilter] = useState("all");

    const { data, isLoading, refetch } = useGetAllAppllicationOfJobQuery(jobId);
    const applications = data?.data || [];
    const user = useSelector((state) => state.authSlice.user);

    const [updateStatus] = useUpdateStatusMutation();

    useEffect(() => {
        refetch();
    }, [jobId, refetch]);

    const filteredApplications = applications.filter(application => {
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

    const updateStatusHandler = async (applicationId, newStatus) => {
        if (user) {
            try {
                const res = await updateStatus({ appId: applicationId, status: newStatus })
                refetch();
                Swal.fire({
                    icon: "success",
                    title: "Application Status Updated",
                    text: res.message || "You application status updated successfully!",
                });
            } catch (err) {
                console.error("Error updating application status:", err);
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: err?.data?.message || "Failed to update application status. Please try again.",
                });
            }
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header with back button */}
                <div className="flex items-center mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-4 py-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition"
                    >
                        <FaArrowLeft /> Back to Jobs
                    </button>
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
                        <FaBriefcase className="text-indigo-500" />
                        Job Applications
                    </h1>
                    <p className="text-xl text-gray-600">
                        Managing applications for: {applications[0]?.job?.title || "this position"}
                    </p>
                    <p className="text-md text-gray-500 mt-2">
                        Total applications: {applications.length}
                    </p>
                </div>

                {/* Status Filters */}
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
                                            src={application.seeker?.avatar || "https://via.placeholder.com/40"}
                                            alt={application.seeker?.username}
                                            className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100"
                                        />
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800">{application.seeker?.username}</h3>
                                            <p className="text-gray-600 flex items-center gap-1">
                                                <FaEnvelope className="text-indigo-500" />
                                                {application.seeker?.email}
                                            </p>
                                            <p className="text-md text-indigo-600 font-medium mt-2">Applied for: {application.job?.title}</p>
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
                                    <div>
                                        <p>Applied on: {formatDate(application.createdAt)}</p>
                                    </div>

                                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                                        <a
                                            href={application.seeker?.resume}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition"
                                        >
                                            <FaFileAlt /> View Resume
                                        </a>

                                        {application.status === "pending" && (
                                            <>
                                                <button
                                                    onClick={() => updateStatusHandler(application._id, "accepted")}
                                                    className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
                                                >
                                                    Accept
                                                </button>
                                                <button
                                                    onClick={() => updateStatusHandler(application._id, "rejected")}
                                                    className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="bg-white rounded-2xl shadow-md p-8 text-center">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">No applications found</h3>
                            <p className="text-gray-600">
                                {filter === "all"
                                    ? "This job doesn't have any applications yet."
                                    : `This job doesn't have any applications with status: ${getStatusText(filter)}`}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ViewJobApplications;