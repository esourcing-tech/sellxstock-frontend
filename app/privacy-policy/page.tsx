import Link from "next/link";
import { 
  FaShieldAlt, 
  FaUserLock, 
  FaDatabase, 
  FaCookie, 
  FaLink, 
  FaUserCheck,
  FaSync,
  FaEnvelope,
  FaIndustry,
  FaCertificate,
  FaLock,
  FaEye,
  FaHandshake,
  FaCog
} from "react-icons/fa";
import SEO from "../components/SEO";

export const metadata = {
  title: "Privacy Policy | SellxStock - Industrial Materials Platform",
  description: "Industrial-grade privacy policy for SellxStock - Your trusted platform for MEP materials trading. Learn how we protect your business data.",
};

export default function PrivacyPage() {
  const privacySections = [
    {
      id: "information",
      title: "Information We Collect",
      icon: FaDatabase,
      color: "blue",
      points: [
        "Enquiry Information: When buyers fill out enquiry forms, we collect their name, email, phone number, and message.",
        "Technical Data: We may collect IP addresses and browser details to improve website performance and security.",
        "Business Information: Company details and industrial requirements for MEP material procurement."
      ]
    },
    {
      id: "usage",
      title: "How We Use the Information",
      icon: FaCog,
      color: "green",
      points: [
        "To respond to buyer enquiries and facilitate business connections.",
        "To improve website functionality and content accuracy for industrial users.",
        "To communicate platform updates or respond to business queries.",
        "To maintain quality assurance and service standards."
      ]
    },
    {
      id: "protection",
      title: "Data Protection",
      icon: FaLock,
      color: "red",
      points: [
        "We store collected data securely and restrict access to authorized personnel only.",
        "Industrial-grade encryption for all sensitive business communications.",
        "We do not sell, rent, or share buyer data with third parties for marketing purposes.",
        "Regular security audits and compliance checks."
      ]
    },
    {
      id: "cookies",
      title: "Cookies & Tracking",
      icon: FaCookie,
      color: "amber",
      points: [
        "Our website may use basic cookies to enhance your browsing experience.",
        "Industrial analytics for platform performance monitoring.",
        "You can choose to disable cookies in your browser settings.",
        "No intrusive tracking or behavioral monitoring."
      ]
    },
    {
      id: "third-party",
      title: "Third-Party Links",
      icon: FaLink,
      color: "purple",
      points: [
        "SellxStock may contain links to external websites for reference.",
        "We are not responsible for their privacy policies or practices.",
        "All external links are verified for business relevance.",
        "We recommend reviewing third-party privacy policies separately."
      ]
    },
    {
      id: "rights",
      title: "Your Rights",
      icon: FaUserCheck,
      color: "indigo",
      points: [
        "You may request access, correction, or deletion of your personal data.",
        "Right to data portability and processing restrictions.",
        "Direct contact for privacy-related concerns.",
        "Transparent data handling processes."
      ]
    },
    {
      id: "updates",
      title: "Policy Updates",
      icon: FaSync,
      color: "orange",
      points: [
        "This Privacy Policy may be updated periodically.",
        "Continued use of the website after changes means you accept the revised policy.",
        "Major changes will be communicated to registered users.",
        "Version control and update history maintained."
      ]
    }
  ];

  const securityFeatures = [
    { icon: FaShieldAlt, label: "Data Encryption", status: "Active" },
    { icon: FaUserLock, label: "Access Control", status: "Enabled" },
    { icon: FaEye, label: "Privacy First", status: "Verified" },
    { icon: FaHandshake, label: "Trust Protocol", status: "Running" }
  ];

  return (
    <>
    <SEO page='privacy' />
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50/20">
      {/* Industrial Header */}
      <div className="bg-gradient-to-r from-gray-900 to-green-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10"
             style={{
               backgroundImage: `
                 linear-gradient(30deg, transparent 49%, currentColor 50%, transparent 51%),
                 linear-gradient(-30deg, transparent 49%, currentColor 50%, transparent 51%)
               `,
               backgroundSize: '60px 60px'
             }}>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            {/* Premium Icon Container */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 rounded-3xl blur-lg opacity-50 animate-pulse"></div>
                <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
                  <FaShieldAlt className="text-6xl text-white" />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-400 rounded-full animate-bounce delay-75"></div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
              Industrial-Grade Data Protection for MEP Material Trading Platform
            </p>
            
            {/* Security Badges */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <FaLock className="text-green-400" />
                  Data Encrypted
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <FaUserLock className="text-blue-400" />
                  Access Controlled
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <FaCertificate className="text-amber-400" />
                  Compliance Ready
                </span>
              </div>
            </div>

            {/* Security Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto">
              {securityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <Icon className="text-2xl text-green-300 mx-auto mb-2" />
                    <div className="text-white text-sm font-semibold mb-1">{feature.label}</div>
                    <div className="text-green-200 text-xs">{feature.status}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 sticky top-8 p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FaIndustry className="text-green-600" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {privacySections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <Icon className="text-green-500 text-lg" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </a>
                  );
                })}
              </nav>

              {/* Security Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Security Status</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Data Protection</span>
                    <span className="font-semibold text-green-600">Active</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Encryption</span>
                    <span className="font-semibold text-blue-600">256-bit</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Compliance</span>
                    <span className="font-semibold text-purple-600">✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="p-8">
                {/* Introduction */}
                <section className="mb-12">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50/50 border-l-4 border-green-500 p-8 rounded-2xl">
                    <p className="text-gray-800 text-lg leading-relaxed font-medium">
                      At <strong className="text-green-700 bg-green-100 px-2 py-1 rounded">SellxStock</strong> (we, our, or us), your privacy and data security are paramount. This Industrial Privacy Policy explains how we collect, use, and protect the information you provide while using our MEP materials trading platform.
                    </p>
                    <p className="text-gray-700 mt-4 flex items-center gap-2">
                      <FaIndustry className="text-green-500" />
                      We maintain enterprise-grade security protocols to ensure your business data remains protected throughout your engagement with our platform.
                    </p>
                  </div>
                </section>

                {/* Privacy Sections */}
                {privacySections.map((section, index) => {
                  const Icon = section.icon;
                  const colorMap = {
                    blue: 'blue',
                    green: 'green',
                    red: 'red',
                    amber: 'amber',
                    purple: 'purple',
                    indigo: 'indigo',
                    orange: 'orange'
                  };
                  
                  const colorClasses = {
                    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-600' },
                    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: 'text-green-600' },
                    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'text-red-600' },
                    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-600' },
                    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: 'text-purple-600' },
                    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', icon: 'text-indigo-600' },
                    orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', icon: 'text-orange-600' }
                  };

                  const colorClass = colorClasses[section.color as keyof typeof colorClasses];

                  return (
                    <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                          <div className={`absolute inset-0 ${colorClass.bg.replace('bg-', 'bg-')} rounded-2xl blur-md opacity-50`}></div>
                          <div className={`relative ${colorClass.bg} p-4 rounded-2xl border ${colorClass.border} shadow-lg`}>
                            <Icon className={`text-2xl ${colorClass.icon}`} />
                          </div>
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900">{index + 1}. {section.title}</h2>
                          <p className="text-gray-600 mt-1">Data Protection Protocol</p>
                        </div>
                      </div>

                      <div className={`${colorClass.bg} border ${colorClass.border} rounded-2xl p-6 shadow-lg`}>
                        <ul className="space-y-4">
                          {section.points.map((point, pointIndex) => (
                            <li key={pointIndex} className="flex items-start gap-3">
                              <div className={`${colorClass.bg} p-2 rounded-lg border ${colorClass.border} mt-1 flex-shrink-0`}>
                                <div className={`w-2 h-2 rounded-full ${colorClass.bg.replace('bg-', 'bg-').replace('-50', '-500')}`}></div>
                              </div>
                              <p className="text-gray-700 leading-relaxed">{point}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  );
                })}

                {/* Contact Information */}
                <section className="mb-8">
                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
                    <h2 className="text-2xl font-bold mb-6 text-center">Privacy Support</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="text-center">
                        <FaEnvelope className="text-3xl mx-auto mb-3 text-green-200" />
                        <h3 className="font-semibold mb-2">Email Support</h3>
                        <a href="mailto:stocksell2025@gmail.com" className="text-green-100 hover:text-white transition-colors">
                          stocksell2025@gmail.com
                        </a>
                        <p className="text-green-200 text-sm mt-2">For privacy-related concerns</p>
                      </div>
                      <div className="text-center">
                        <FaUserCheck className="text-3xl mx-auto mb-3 text-green-200" />
                        <h3 className="font-semibold mb-2">Data Rights</h3>
                        <p className="text-green-100">Access, Correction, Deletion</p>
                        <p className="text-green-200 text-sm mt-2">Your rights protected</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Compliance Footer */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <FaCertificate className="text-amber-500 text-xl" />
                    <span className="text-gray-800 font-semibold">INDUSTRIAL COMPLIANCE</span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    This privacy policy adheres to industrial data protection standards and is regularly reviewed for compliance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}