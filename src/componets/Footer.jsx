import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <FaBriefcase className="h-8 w-8 text-indigo-400" />
              <span className="ml-2 text-2xl font-bold">JobPortal</span>
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              Connecting talented professionals with amazing opportunities. Find your dream job or the perfect candidate with our platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-indigo-400">
                <FaFacebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-indigo-400">
                <FaTwitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-indigo-400">
                <FaLinkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-indigo-400">
                <FaInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-indigo-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/joblist" className="text-gray-300 hover:text-indigo-400">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-indigo-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-indigo-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <FaMapMarkerAlt className="h-5 w-5 text-indigo-400 mr-3" />
                <span className="text-gray-300">201-202, IT Park, Mota Varachha, Surat-394105</span>
              </div>
              <div className="flex items-center">
                <FaPhone className="h-5 w-5 text-indigo-400 mr-3" />
                <span className="text-gray-300">+91 9876543210</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="h-5 w-5 text-indigo-400 mr-3" />
                <span className="text-gray-300">dreamjob@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} JobPortal. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-300 hover:text-indigo-400 text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-300 hover:text-indigo-400 text-sm">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-gray-300 hover:text-indigo-400 text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;