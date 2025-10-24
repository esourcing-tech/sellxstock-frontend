import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaShieldAlt,
  FaFileContract,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-200 py-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-indigo-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-green-500 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 relative z-10">
        {/* Quick Links */}
        <div className="space-y-5">
          <h3 className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Quick Links
          </h3>
          <ul className="text-gray-400 text-base space-y-3">
            <li>
              <Link
                href="/"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div className="space-y-5">
          <h3 className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Legal
          </h3>
          <ul className="text-gray-400 text-base space-y-3">
            <li>
              <Link
                href="/terms-and-conditions"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <FaFileContract className="mr-2 text-sm" />
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <FaShieldAlt className="mr-2 text-sm" />
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/refund-policy"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Refund Policy
              </Link>
            </li>
            <li>
              <Link
                href="/shipping-policy"
                className="hover:text-white transition-all duration-300 flex items-center group"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Shipping Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-5">
          <h3 className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Contact
          </h3>
          <div className="text-gray-400 text-base space-y-3">
            <p className="font-semibold text-gray-300">Head Office:</p>
            <p className="leading-relaxed">
              S-33/S-46, 2nd Floor,
              <br />
              Fantasia Business Park Premises,
              <br />
              Plot no. 47, Sec-30A,
              <br />
              Vashi, Navi Mumbai – 400 703, Maharashtra, India
            </p>
            <div className="space-y-2">
              <p className="text-gray-300 flex items-center gap-2">
                <span className="font-semibold"> Phone:</span>
                <a
                  href="tel:+917021980864"
                  className="hover:text-white transition-colors"
                >
                  7021980864
                </a>
              </p>
              <p className="text-gray-300 flex items-center gap-2">
                <span className="font-semibold"> Email:</span>
                <a
                  href="mailto:stocksell2025@gmail.com?subject=SellXStock%20Enquiry&body=Hello%2C%20I%20want%20to%20know%20about%20your%20products."
                  className="hover:text-white transition-colors"
                >
                  stocksell2025@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* About & Social */}
        <div className="space-y-5">
          <h3 className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Excess Materials
          </h3>
          <p className="text-gray-400 text-base leading-relaxed">
            A secure platform for buyers to browse and purchase mechanical,
            electrical, and plumbing excess materials. We connect businesses
            with quality recycled materials.
          </p>
          <div className="flex space-x-4 pt-2">
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
              aria-label="Facebook"
            >
              <FaFacebookF className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
              aria-label="Instagram"
            >
              <FaInstagram className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-400 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
              aria-label="Twitter"
            >
              <FaTwitter className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
