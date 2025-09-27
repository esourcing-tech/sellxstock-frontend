import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-xl mb-4">Quick Links</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-xl mb-4">Contact</h3>
          <p className="text-gray-400 text-sm font-semibold">Head Office:</p>
          <p className="text-gray-400 text-sm">
            S-33/S-46, 2nd Floor,
            <br />
            Fantasia Business Park Premises,
            <br />
            Plot no. 47, Sec-30A,
            <br />
            Vashi, Navi Mumbai – 400 703, Maharashtra, India
          </p>
          <p className="text-gray-400 text-sm mt-2">Phone: 7021980864</p>
          <p className="text-gray-400 text-sm">Email: stocksell2025@gmail.com</p>
        </div>

        {/* About & Social */}
        <div>
          <h3 className="font-bold text-xl mb-4">Excess Materials</h3>
          <p className="text-gray-400 text-sm">
            A secure platform for buyers to browse and purchase mechanical,
            electrical, and plumbing excess materials.
          </p>
          <div className="flex space-x-3 mt-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-600 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-pink-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-700 transition-colors"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-400 transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
