import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBriefcase,
  FaUser,
  FaSignOutAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaHome,
  FaSearch,
  FaAddressCard,
  FaInfoCircle,
  FaChartLine
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../utils/authAPI";
import { MdDashboard } from "react-icons/md";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const [logoutUser] = useLogoutUserMutation();
  const user = useSelector((state) => state.authSlice.user);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/")
    setIsProfileDropdownOpen(false);
  };

  const defaultNavLinks = [
    { path: "/", label: "Home", icon: <FaHome /> },
    { path: "/joblist", label: "Browse Jobs", icon: <FaSearch /> },
    { path: "/about", label: "About", icon: <FaInfoCircle /> },
    { path: "/contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  const getRoleSpecificLinks = () => {
    if (!user) return [];
    if (user.role === "seeker") {
      return [
        { path: "/seeker/my-applications", label: "My Applications", icon: <FaBriefcase /> },
        { path: "/seeker/profile", label: "Profile", icon: <FaUser /> },
      ];
    } else if (user.role === "employer") {
      return [
        { path: "/employer/my-jobs", label: "My Jobs", icon: <FaBriefcase /> },
        { path: "/employer/applications", label: "Applications", icon: <FaAddressCard /> },
        { path: "/employer/profile", label: "Profile", icon: <FaUser /> },
      ];
    } else if (user.role === "admin") {
      return [
        { path: "/admin/dashboard", label: "Dashboard", icon: <MdDashboard /> },
        { path: "/admin/users", label: "Users", icon: <FaUser /> },
        { path: "/admin/jobs", label: "Jobs", icon: <FaBriefcase /> },
        { path: "/admin/application", label: "Applications", icon: <FaChartLine /> },
      ];
    } else {
      return [];
    }
  };

  const roleSpecificLinks = getRoleSpecificLinks();

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and main nav */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <FaBriefcase className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-800">JobPortal</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
              {defaultNavLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${location.pathname === link.path
                    ? "text-indigo-600 bg-indigo-100"
                    : "text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
                    }`}
                >
                  <span className="mr-1">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side items */}
          <div className="flex items-center">
            {/* If user is logged in */}
            {user ? (
              <>
                {/* User profile dropdown - Desktop */}
                <div className="hidden md:ml-4 md:flex md:items-center relative">
                  <button
                    onClick={toggleProfileDropdown}
                    className="flex items-center text-sm rounded-full focus:outline-none"
                  >
                    <img
                      className="h-8 w-8 rounded-full"
                      src={user.avatar}
                      alt={user.username}
                    />
                    <span className="ml-2 text-gray-700 font-medium hidden lg:inline">
                      {user.username}
                    </span>
                  </button>

                  {/* Profile dropdown menu */}
                  {isProfileDropdownOpen && (
                    <div className="origin-top-right absolute right-2 top-10 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1" role="menu" aria-orientation="vertical">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="text-sm text-gray-900 font-medium">{user.username}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                          <p className="text-xs text-gray-500 capitalize mt-1">
                            {user.role} Account
                          </p>
                        </div>

                        {/* Role-specific links in dropdown */}
                        {roleSpecificLinks.map((link) => (
                          <Link
                            key={link.path}
                            to={link.path}
                            className=" px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                            role="menuitem"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <span className="mr-2">{link.icon}</span>
                            {link.label}
                          </Link>
                        ))}

                        <button
                          onClick={handleLogout}
                          className=" w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center mt-2 border-t border-gray-100 pt-2"
                          role="menuitem"
                        >
                          <FaSignOutAlt className="mr-2" />
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* If user is not logged in */
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {/* Default links for mobile */}
            {defaultNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={` px-3 py-2 rounded-md text-base font-medium flex items-center ${location.pathname === link.path
                  ? "text-indigo-600 bg-indigo-100"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
                  }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            ))}

            {/* Mobile user section */}
            {user ? (
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex items-center px-4 mb-3">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={user.avatar}
                    alt={user.username}
                  />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-800">{user.username}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role} Account</p>
                  </div>
                </div>

                {/* Role-specific links for mobile */}
                <div className="mt-3 px-2 space-y-1">
                  {roleSpecificLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className=" px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 flex items-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="mr-2">{link.icon}</span>
                      {link.label}
                    </Link>
                  ))}

                  <button
                    onClick={handleLogout}
                    className=" w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 flex items-center mt-2 border-t border-gray-200 pt-2"
                  >
                    <FaSignOutAlt className="mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex space-x-2">
                  <Link
                    to="/login"
                    className="flex-1 text-center px-4 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="flex-1 text-center px-4 py-2 rounded-md text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;