import { useState, useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaFileAlt,
  FaTools,
  FaEdit,
  FaSave,
  FaTimes,
  FaCamera,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { useUpdateProfileMutation, useUpdateResumeMutation } from "../../utils/authAPI";
import Swal from "sweetalert2";

const SeekerProfile = () => {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingResume, setIsEditingResume] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const seeker = useSelector((state) => state.authSlice.user);

  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    bio: "",
    resume: "",
    skills: [],
    avatar: "",
  });

  const [resumeFile, setResumeFile] = useState(null);

  const [updateProfile] = useUpdateProfileMutation();
  const [updateResume] = useUpdateResumeMutation();

  useEffect(() => {
    if (seeker) {
      setProfileData({
        username: seeker.username || "",
        email: seeker.email || "",
        bio: seeker.bio || "",
        resume: seeker.resume || "",
        skills: Array.isArray(seeker.skills) ? seeker.skills : [],
        avatar: seeker.avatar || "",
      });
    }
  }, [seeker]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...profileData.skills];
    updatedSkills[index] = value;
    setProfileData((prev) => ({ ...prev, skills: updatedSkills }));
  };

  const addNewSkill = () => {
    setProfileData((prev) => ({
      ...prev,
      skills: [...prev.skills, "New Skill"],
    }));
  };

  const removeSkill = (index) => {
    const updatedSkills = [...profileData.skills];
    updatedSkills.splice(index, 1);
    setProfileData((prev) => ({ ...prev, skills: updatedSkills }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileData((prev) => ({
          ...prev,
          avatar: event.target.result,
        }));
      };
      reader.readAsDataURL(file);
      setAvatarFile(file);
    }
  };
  const handleResumeFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      setProfileData((prev) => ({
        ...prev,
        resume: file.name,
      }));
    }
  };

  const saveProfileChanges = async () => {
    setProfileLoading(true);
    if (seeker) {
      try {
        const formData = new FormData();
        formData.append("username", profileData.username);
        formData.append("email", profileData.email);
        formData.append("bio", profileData.bio);

        formData.append("skills", profileData.skills || []);

        if (avatarFile) {
          formData.append("avatar", avatarFile);
        }

        const res = await updateProfile(formData).unwrap();

        setIsEditingProfile(false);
        setAvatarFile(null);

        Swal.fire({
          icon: "success",
          title: "Profile Updated",
          text: res.message || "Your profile has been updated successfully!",
        });
      } catch (err) {
        console.error("Error saving profile:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to update profile. Please try again.",
        });
      } finally {
        setProfileLoading(false);
      }
    }
  };


  const saveResumeChanges = async () => {
    setResumeLoading(true);
    if (seeker) {
      try {
        const formData = new FormData();
        if (resumeFile) {
          formData.append("resume", resumeFile);
        }

        const res = await updateResume(formData).unwrap();

        setIsEditingResume(false);
        setResumeFile(null);

        Swal.fire({
          icon: "success",
          title: "Resume Updated",
          text: res.message || "Your resume has been updated successfully!",
        });
      } catch (err) {
        console.error("Error saving resume:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to update resume. Please try again.",
        });
      } finally {
        setResumeLoading(false);
      }
    }
  };

  const cancelProfileEditing = () => {
    setIsEditingProfile(false);
    setAvatarFile(null);

    if (seeker) {
      setProfileData({
        username: seeker.username || "",
        email: seeker.email || "",
        bio: seeker.bio || "",
        resume: seeker.resume || "",
        skills: Array.isArray(seeker.skills) ? seeker.skills : [],
        avatar: seeker.avatar || "",
      });
    }
  };

  const cancelResumeEditing = () => {
    setIsEditingResume(false);
    setResumeFile(null);

    if (seeker) {
      setProfileData(prev => ({
        ...prev,
        resume: seeker.resume || ""
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
          <div className="relative">
            <img
              src={profileData.avatar}
              alt="Avatar"
              className="w-32 h-32 rounded-full border-4 border-indigo-500 shadow-md"
            />
            {isEditingProfile && (
              <label className="absolute bottom-0 right-0 bg-indigo-500 text-white p-2 rounded-full shadow-md hover:bg-indigo-600 transition cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <FaCamera size={14} />
              </label>
            )}
          </div>

          <div className="flex-1 text-center md:text-left">
            {isEditingProfile ? (
              <div className="space-y-4">
                <input
                  type="text"
                  name="username"
                  value={profileData.username}
                  onChange={handleChange}
                  className="text-2xl font-bold text-gray-800 border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Username"
                />
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    readOnly
                    onChange={handleChange}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Email Address"
                  />
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-gray-800">
                  {profileData.username}
                </h1>
                <p className="text-gray-600 flex items-center justify-center md:justify-start gap-2 mt-2">
                  <FaEnvelope className="text-indigo-500" /> {profileData.email}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <FaUser className="text-indigo-500" /> About Me
          </h2>
          {isEditingProfile ? (
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Tell us about yourself..."
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{profileData.bio}</p>
          )}
        </div>

        {/* Resume */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <FaFileAlt className="text-indigo-500" /> Resume
            </h2>
            {!isEditingResume && (
              <button
                onClick={() => setIsEditingResume(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition"
              >
                <FaEdit /> Update Resume
              </button>
            )}
          </div>

          {isEditingResume ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-600">Upload a file:</span>
                <label className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition shadow-md hover:shadow-lg cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeFileChange}
                    className="hidden"
                  />
                  Select File
                </label>
                {resumeFile && (
                  <span className="text-sm text-gray-600">{resumeFile.name}</span>
                )}
              </div>
              <div className="flex justify-end gap-4 mt-4">
                {
                  resumeLoading ? (
                    <p></p>
                  ) : (
                    <button
                      onClick={cancelResumeEditing}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
                    >
                      <FaTimes /> Cancel
                    </button>
                  )
                }

                <button
                  onClick={saveResumeChanges}
                  disabled={resumeLoading}
                  className={`flex items-center gap-2 px-4 py-2  text-white rounded-lg hover:bg-indigo-600 transition ${resumeLoading ? "cursor-not-allowed bg-indigo-400" : "cursor-pointer bg-indigo-500"} `}
                >
                  <FaSave /> {resumeLoading ? "Saving..." : "Save Resume"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              {profileData.resume ? (
                <a
                  href={profileData.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition shadow-md hover:shadow-lg"
                >
                  View Resume
                </a>
              ) : (
                <p className="text-gray-600">No resume uploaded yet.</p>
              )}
            </div>
          )}
        </div>

        {/* Skills */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <FaTools className="text-indigo-500" /> Skills
            </h2>
            {isEditingProfile && (
              <button
                onClick={addNewSkill}
                className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition"
              >
                Add Skill
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {isEditingProfile ? (
              profileData.skills.length === 0 ? (
                <p className="text-gray-600">No skills added</p>
              ) : (
                profileData.skills.map((skill, index) => (
                  <div key={index} className="relative">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => handleSkillChange(index, e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => removeSkill(index)}
                      className="absolute -right-2 -top-2 bg-red-500 text-white p-1 rounded-full text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))
              )
            ) : (
              profileData.skills.length === 0 ? (
                <p className="text-gray-600">No skills added</p>
              ) : (
                profileData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-medium shadow-sm"
                  >
                    {skill}
                  </span>
                ))
              )
            )}
          </div>

          {/* Edit Profile Button - Moved below skills */}
          {!isEditingProfile && (
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setIsEditingProfile(true)}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 transition shadow-md"
              >
                <FaEdit /> Edit Profile
              </button>
            </div>
          )}
        </div>

        {/* Profile Action Buttons */}
        {isEditingProfile && (
          <div className="flex justify-end gap-4 mt-8">
            {profileLoading ? (
              <p></p>
            ) : (
              <button
                onClick={cancelProfileEditing}
                className="flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-800 font-medium rounded-lg hover:bg-gray-400 transition shadow-md"
              >
                <FaTimes /> Cancel
              </button>
            )}
            <button
              onClick={saveProfileChanges}
              disabled={profileLoading}
              className={`flex items-center gap-2 px-6 py-3  text-white font-medium rounded-lg hover:bg-indigo-600 transition shadow-md ${profileLoading ? "cursor-not-allowed bg-indigo-300" : "cursor-pointer bg-indigo-500"}`}
            >
              <FaSave /> {profileLoading ? "Saving Profile..." : "Save Profile Changes"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeekerProfile;