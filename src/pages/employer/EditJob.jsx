import { useState, useEffect } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import { useGetJobByIdQuery, useUpdateJobMutation } from "../../utils/jobAPI";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../componets/Loader";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

const EditJob = () => {

  const { jobId } = useParams()

  const [updateJob] = useUpdateJobMutation();
  const user = useSelector((state) => state.authSlice.user);

  const { data: job, isLoading, refetch } = useGetJobByIdQuery(jobId);

  const [jobData, setJobData] = useState({
    title: "",
    description: "",
    location: "",
    minsalary: "",
    maxsalary: "",
    time: "fulltime",
    skillsRequired: [""],
  });

  useEffect(() => {
    refetch();
  }, [])


  useEffect(() => {
    if (job?.data) {
      const jobInfo = job.data;
      setJobData({
        title: jobInfo.title || "",
        description: jobInfo.description || "",
        location: jobInfo.location || "",
        minsalary: jobInfo.salary?.min || "",
        maxsalary: jobInfo.salary?.max || "",
        time: jobInfo.time || "fulltime",
        skillsRequired: jobInfo.skillsRequired?.length > 0
          ? jobInfo.skillsRequired
          : [""],
      });
    }
  }, [job]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJobData({
      ...jobData,
      [name]: value
    });
  };

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...jobData.skillsRequired];
    updatedSkills[index] = value;
    setJobData({
      ...jobData,
      skillsRequired: updatedSkills
    });
  };

  const addSkill = () => {
    setJobData({
      ...jobData,
      skillsRequired: [...jobData.skillsRequired, ""]
    });
  };

  const removeSkill = (index) => {
    const updatedSkills = [...jobData.skillsRequired];
    updatedSkills.splice(index, 1);
    setJobData({
      ...jobData,
      skillsRequired: updatedSkills
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user) {

      try {
        const formData = {
          title: jobData.title,
          description: jobData.description,
          location: jobData.location,
          minsalary: jobData.minsalary,
          maxsalary: jobData.maxsalary,
          time: jobData.time,
          skillsRequired: jobData.skillsRequired.filter(skill => skill.trim() !== "")
        }

        const res = await updateJob({ id: jobId, data: formData }).unwrap();

        Swal.fire({
          icon: "success",
          title: "Job Details Updated",
          text: res.message || "You job details updated successfully!",
        });
        navigate("/employer/my-jobs");
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to update job details. Please try again.",
        });
      }
    }
  };

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Edit A Job</h1>
          <p className="text-xl text-gray-600">Fill out the form below to edit your job</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
          {/* Job Title */}
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Job Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={jobData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="e.g. Senior Frontend Developer"
            />
          </div>

          {/* Job Description */}
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Job Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={jobData.description}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Describe the role, responsibilities, and requirements..."
            ></textarea>
          </div>

          {/* Location */}
          <div className="mb-6">
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={jobData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="e.g. San Francisco, CA or Remote"
            />
          </div>

          {/* Salary Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="minsalary" className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Salary ($) *
              </label>
              <input
                type="number"
                id="minsalary"
                name="minsalary"
                value={jobData.minsalary}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="e.g. 80000"
              />
            </div>
            <div>
              <label htmlFor="maxsalary" className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Salary ($) *
              </label>
              <input
                type="number"
                id="maxsalary"
                name="maxsalary"
                value={jobData.maxsalary}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="e.g. 120000"
              />
            </div>
          </div>

          {/* Job Type */}
          <div className="mb-6">
            <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
              Job Type *
            </label>
            <select
              id="time"
              name="time"
              value={jobData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="fulltime">Full-time</option>
              <option value="parttime">Part-time</option>
            </select>
          </div>

          {/* Skills Required */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skills Required *
            </label>
            <div className="space-y-3">
              {jobData.skillsRequired.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e.target.value)}
                    required
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="e.g. React, JavaScript, etc."
                  />
                  {jobData.skillsRequired.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addSkill}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <FaPlus /> Add Another Skill
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
          >
            Edit Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditJob;