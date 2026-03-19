import { useState, useEffect, useRef } from "react";
import {
  FaUser,
  FaEnvelope,
  FaBuilding,
  FaGlobe,
  FaMapMarkerAlt,
  FaIndustry,
  FaEdit,
  FaSave,
  FaTimes,
  FaCamera,
  FaPlus
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { useGetCompanyQuery, useUpdateCompanyMutation, useCreateCompanyMutation } from "../../utils/companyAPI";
import { useUpdateProfileMutation } from "../../utils/authAPI";
import Swal from "sweetalert2";

const EmployerProfile = () => {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [isCreatingCompany, setIsCreatingCompany] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [companyLoading, setCompanyLoading] = useState(false);

  const employer = useSelector((state) => state.authSlice.user);
  const { data: company, refetch: refetchCompany } = useGetCompanyQuery();
  const [updateProfile] = useUpdateProfileMutation();
  const [updateCompany] = useUpdateCompanyMutation();
  const [createCompany] = useCreateCompanyMutation();

  useEffect(() => {
    if (employer) {
      refetchCompany();
    }
  }, [employer]);

  const companyData = company?.data || null;

  const avatarInputRef = useRef(null);
  const logoInputRef = useRef(null);

  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    bio: "",
    avatar: null
  });

  const [companyFormData, setCompanyFormData] = useState({
    name: "",
    description: "",
    logo: null,
    website: "",
    location: "",
    industry: ""
  });

  const [avatarPreview, setAvatarPreview] = useState("");
  const [logoPreview, setLogoPreview] = useState("");

  useEffect(() => {
    if (employer) {
      setProfileData({
        username: employer.username || "",
        email: employer.email || "",
        bio: employer.bio || "",
        avatar: null
      });
      setAvatarPreview(employer.avatar || "");
    }

    if (companyData) {
      setCompanyFormData({
        name: companyData.name || "",
        description: companyData.description || "",
        logo: null,
        website: companyData.website || "",
        location: companyData.location || "",
        industry: companyData.industry || ""
      });
      setLogoPreview(companyData.logo || "");
    }
  }, [employer, companyData]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompanyFormData({ ...companyFormData, [name]: value });
  };

  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setProfileData({ ...profileData, avatar: file });
    }
  };

  const handleLogoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setCompanyFormData({ ...companyFormData, logo: file });
    }
  };

  const triggerAvatarInput = () => {
    avatarInputRef.current?.click();
  };

  const triggerLogoInput = () => {
    logoInputRef.current?.click();
  };

  const handleSaveProfile = async () => {
    setProfileLoading(true);
    if (employer) {
      try {
        const formData = new FormData();
        formData.append("username", profileData.username);
        formData.append("email", profileData.email);
        formData.append("bio", profileData.bio);

        if (profileData.avatar) {
          formData.append("avatar", profileData.avatar);
        }

        const res = await updateProfile(formData).unwrap();
        setIsEditingProfile(false);

        Swal.fire({
          icon: "success",
          title: "Profile Updated",
          text: res.message || "Your profile has been updated successfully!",
        });
      } catch (error) {
        console.error("Error saving profile:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: error?.data?.message || "Failed to update profile. Please try again.",
        });
      } finally {
        setProfileLoading(false);
      }
    }
  };


  const handleUpdateCompany = async () => {
    setCompanyLoading(true);
    if (employer) {
      try {
        const formData = new FormData();
        formData.append("name", companyFormData.name);
        formData.append("description", companyFormData.description);
        formData.append("website", companyFormData.website);
        formData.append("location", companyFormData.location);
        formData.append("industry", companyFormData.industry);

        if (companyFormData.logo) {
          formData.append("logo", companyFormData.logo);
        }

        const res = await updateCompany({ id: companyData._id, data: formData }).unwrap();
        refetchCompany();
        setIsEditingCompany(false);

        Swal.fire({
          icon: "success",
          title: "Company Info Updated",
          text: res.message || "Your company info has been updated successfully!",
        });
      } catch (err) {
        console.error("Error updating company:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to update company info. Please try again.",
        });
      } finally {
        setCompanyLoading(false);
      }
    }
  };

  const handleCreateCompany = async () => {
    setCompanyLoading(true);
    if (employer) {
      try {
        const formData = new FormData();
        formData.append("name", companyFormData.name);
        formData.append("description", companyFormData.description);
        formData.append("website", companyFormData.website);
        formData.append("location", companyFormData.location);
        formData.append("industry", companyFormData.industry);

        if (companyFormData.logo) {
          formData.append("logo", companyFormData.logo);
        }

        const res = await createCompany(formData).unwrap();
        refetchCompany();
        setIsCreatingCompany(false);

        Swal.fire({
          icon: "success",
          title: "Company Created",
          text: res.message || "Your company has been created successfully!",
        });
      } catch (err) {
        console.error("Error creating company:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err?.data?.message || "Failed to create company. Please try again.",
        });
      } finally {
        setCompanyLoading(false);
      }
    }
  };

  const handleStartCreateCompany = () => {
    setIsCreatingCompany(true);
    setCompanyFormData({
      name: "",
      description: "",
      logo: null,
      website: "",
      location: "",
      industry: ""
    });
    setLogoPreview("");
  };

  const handleCancelEdit = () => {
    if (isEditingProfile) {
      setIsEditingProfile(false);
      setProfileData({
        username: employer.username || "",
        email: employer.email || "",
        bio: employer.bio || "",
        avatar: null
      });
      setAvatarPreview(employer.avatar || "");
    }

    if (isEditingCompany) {
      setIsEditingCompany(false);
      setCompanyFormData({
        name: companyData.name || "",
        description: companyData.description || "",
        logo: null,
        website: companyData.website || "",
        location: companyData.location || "",
        industry: companyData.industry || ""
      });
      setLogoPreview(companyData.logo || "");
    }

    if (isCreatingCompany) {
      setIsCreatingCompany(false);
      setCompanyFormData({
        name: "",
        description: "",
        logo: null,
        website: "",
        location: "",
        industry: ""
      });
      setLogoPreview("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br mt-10 from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
        {/* Hidden file inputs */}
        <input
          type="file"
          ref={avatarInputRef}
          onChange={handleAvatarSelect}
          accept="image/*"
          className="hidden"
        />
        <input
          type="file"
          ref={logoInputRef}
          onChange={handleLogoSelect}
          accept="image/*"
          className="hidden"
        />

        {/* Header */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <img
              src={avatarPreview || employer?.avatar || "/default-avatar.png"}
              alt="Avatar"
              className="w-28 h-28 rounded-full border-4 border-indigo-500 object-cover"
            />
            {isEditingProfile && (
              <button
                onClick={triggerAvatarInput}
                className="absolute bottom-0 right-0 bg-indigo-500 text-white p-2 rounded-full hover:bg-indigo-600 transition"
              >
                <FaCamera size={14} />
              </button>
            )}
          </div>
          <div className="flex-1">
            {isEditingProfile ? (
              <>
                <input
                  type="text"
                  name="username"
                  value={profileData.username}
                  onChange={handleProfileChange}
                  className="text-2xl font-bold text-gray-800 border border-gray-300 rounded-lg px-4 py-2 w-full mb-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    readOnly
                    onChange={handleProfileChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-gray-800">
                  {employer?.username}
                </h1>
                <p className="text-gray-600 flex items-center gap-2">
                  <FaEnvelope className="text-indigo-500" /> {employer?.email}
                </p>
              </>
            )}
          </div>
        </div>

        {/* About Me */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <FaUser className="text-indigo-500" /> About Me
          </h2>
          {isEditingProfile ? (
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleProfileChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              rows="3"
            />
          ) : (
            <p className="text-gray-700">{employer?.bio || "No bio provided"}</p>
          )}
        </div>

        {/* Profile Edit Button */}
        {!isEditingProfile && !isEditingCompany && !isCreatingCompany && (
          <div className="mb-8 flex justify-end">
            <button
              onClick={() => setIsEditingProfile(true)}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 transition"
            >
              <FaEdit />
              Edit Profile
            </button>
          </div>
        )}

        {/* Profile Action Buttons */}
        {isEditingProfile && (
          <div className="mb-8 flex justify-end gap-4">
            <button
              onClick={handleCancelEdit}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition"
            >
              <FaTimes />
              Cancel
            </button>
            <button
              onClick={handleSaveProfile}
              disabled={profileLoading}
              className={`flex items-center justify-center gap-2 px-5 py-2 text-white font-medium rounded-lg transition ${profileLoading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-500 hover:bg-indigo-600"
                }`}
            >
              <FaSave />
              {profileLoading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        )}

        {/* Company Section */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
            <FaBuilding className="text-indigo-500" /> Company Details
          </h2>

          {!companyData && !isCreatingCompany ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">You haven't created a company profile yet.</p>
              <button
                onClick={handleStartCreateCompany}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 mx-auto"
              >
                <FaPlus />
                Create Company Profile
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img
                    src={logoPreview || companyData?.logo || "https://via.placeholder.com/80"}
                    alt="Company Logo"
                    className="w-20 h-20 rounded-lg border border-gray-300 object-cover"
                  />
                  {(isEditingCompany || isCreatingCompany) && (
                    <button
                      onClick={triggerLogoInput}
                      className="absolute bottom-0 right-0 bg-indigo-500 text-white p-2 rounded-full hover:bg-indigo-600 transition"
                    >
                      <FaCamera size={12} />
                    </button>
                  )}
                </div>
                <div className="flex-1">
                  {(isEditingCompany || isCreatingCompany) ? (
                    <>
                      <input
                        type="text"
                        name="name"
                        value={companyFormData.name}
                        onChange={handleCompanyChange}
                        className="text-lg font-semibold border border-gray-300 rounded-lg px-3 py-1 w-full mb-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="Company Name"
                      />
                      <textarea
                        name="description"
                        value={companyFormData.description}
                        onChange={handleCompanyChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        rows="2"
                        placeholder="Company Description"
                      />
                    </>
                  ) : (
                    <>
                      <h3 className="text-lg font-semibold">
                        {companyData?.name || "No company name"}
                      </h3>
                      <p className="text-gray-700">
                        {companyData?.description || "No description provided"}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(isEditingCompany || isCreatingCompany) ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                      <div className="relative">
                        <FaGlobe className="absolute left-3 top-2.5 text-gray-400" />
                        <input
                          type="text"
                          name="website"
                          value={companyFormData.website}
                          onChange={handleCompanyChange}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <div className="relative">
                        <FaMapMarkerAlt className="absolute left-3 top-2.5 text-gray-400" />
                        <input
                          type="text"
                          name="location"
                          value={companyFormData.location}
                          onChange={handleCompanyChange}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="Company Location"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                      <div className="relative">
                        <FaIndustry className="absolute left-3 top-2.5 text-gray-400" />
                        <input
                          type="text"
                          name="industry"
                          value={companyFormData.industry}
                          onChange={handleCompanyChange}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="Industry Type"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="flex items-center gap-2 text-gray-700">
                      <FaGlobe className="text-indigo-500" />{" "}
                      {companyData?.website || "No website provided"}
                    </p>
                    <p className="flex items-center gap-2 text-gray-700">
                      <FaMapMarkerAlt className="text-indigo-500" />{" "}
                      {companyData?.location || "No location provided"}
                    </p>
                    <p className="flex items-center gap-2 text-gray-700">
                      <FaIndustry className="text-indigo-500" />{" "}
                      {companyData?.industry || "No industry specified"}
                    </p>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* Company Action Buttons */}
        {(isEditingCompany || isCreatingCompany) && (
          <div className="flex justify-end gap-4">
            <button
              onClick={handleCancelEdit}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-gray-500 text-white font-medium rounded-lg hover:bg-gray-600 transition"
            >
              <FaTimes />
              Cancel
            </button>
            <button
              onClick={isCreatingCompany ? handleCreateCompany : handleUpdateCompany}
              disabled={companyLoading}
              className={`flex items-center justify-center gap-2 px-5 py-2 text-white font-medium rounded-lg transition ${companyLoading
                ? "bg-green-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
                }`}
            >
              <FaSave />
              {companyLoading
                ? "Saving..."
                : isCreatingCompany ? "Create Company" : "Save Company"
              }
            </button>
          </div>
        )}

        {/* Company Edit Button (only show when company exists and not in edit mode) */}
        {companyData && !isEditingCompany && !isCreatingCompany && !isEditingProfile && (
          <div className="flex justify-end">
            <button
              onClick={() => setIsEditingCompany(true)}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition"
            >
              <FaEdit />
              Edit Company Info
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployerProfile;