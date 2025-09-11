"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData); // 👈 backend API call yaha connect kar sakte ho
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Contact Us</h1>

        <p className="text-gray-700 text-lg mb-6">
          Have questions about scrap materials, buying process, or need support?
          Fill out the form below or reach out to us directly.
        </p>

        {submitted && (
          <div className="bg-green-100 text-green-800 p-4 rounded mb-6">
            ✅ Thank you for contacting us! We will get back to you soon.
          </div>
        )}

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
              placeholder="Write your message"
              rows={5}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Direct Contact Info */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Or Reach Us At:
          </h2>
          <ul className="text-gray-700 text-lg space-y-1">
            <li>
               Email:{" "}
              <a href="mailto:info@scrapaccess.com" className="text-blue-600 hover:underline">
                info@scrapaccess.com
              </a>
            </li>
            <li>Phone: +91 8291890060</li>
            <li>
               Address: Shehnai Hall, Kamla Raman Nagar, Baiganwadi, Govandi,
              Mumbai 400043
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
