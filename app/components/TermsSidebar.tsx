"use client";

import React, { useState, useEffect } from "react";
import { 
  FaRocket, 
  FaBox, 
  FaEnvelope, 
  FaShieldAlt, 
  FaBalanceScale, 
  FaSync, 
  FaPhone,
  FaChevronRight,
  FaCheck
} from "react-icons/fa";

export default function TermsSidebar() {
  const [activeSection, setActiveSection] = useState("purpose");
  const [isScrolling, setIsScrolling] = useState(false);

  const handleScrollClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();
    setIsScrolling(true);
    setActiveSection(id);

    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      window.history.pushState(null, "", `#${id}`);
    }

    setTimeout(() => setIsScrolling(false), 1000);
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isScrolling) return;

      const sections = items.map(item => document.getElementById(item.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(items[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolling]);

  const items = [
    { 
      id: "purpose", 
      label: "Platform Purpose", 
      icon: FaRocket,
      color: "blue",
      description: "Scope & Objectives"
    },
    { 
      id: "listings", 
      label: "Product Listings", 
      icon: FaBox,
      color: "purple",
      description: "Accuracy & Management"
    },
    { 
      id: "enquiries", 
      label: "Buyer Enquiries", 
      icon: FaEnvelope,
      color: "green",
      description: "Process & Guidelines"
    },
    { 
      id: "property", 
      label: "Intellectual Property", 
      icon: FaShieldAlt,
      color: "red",
      description: "Rights & Protection"
    },
    { 
      id: "liability", 
      label: "Liability", 
      icon: FaBalanceScale,
      color: "orange",
      description: "Limitations & Disclaimers"
    },
    { 
      id: "changes", 
      label: "Terms Updates", 
      icon: FaSync,
      color: "indigo",
      description: "Modification Policy"
    },
    { 
      id: "contact", 
      label: "Contact", 
      icon: FaPhone,
      color: "blue",
      description: "Support & Information"
    },
  ];

  const colorClasses = {
    blue: "bg-blue-500 text-white",
    purple: "bg-purple-500 text-white",
    green: "bg-green-500 text-white",
    red: "bg-red-500 text-white",
    orange: "bg-orange-500 text-white",
    indigo: "bg-indigo-500 text-white"
  };

  const activeColorClasses = {
    blue: "border-blue-500 bg-blue-50 text-blue-700",
    purple: "border-purple-500 bg-purple-50 text-purple-700",
    green: "border-green-500 bg-green-50 text-green-700",
    red: "border-red-500 bg-red-50 text-red-700",
    orange: "border-orange-500 bg-orange-50 text-orange-700",
    indigo: "border-indigo-500 bg-indigo-50 text-indigo-700"
  };

  const hoverColorClasses = {
    blue: "hover:border-blue-300 hover:bg-blue-25",
    purple: "hover:border-purple-300 hover:bg-purple-25",
    green: "hover:border-green-300 hover:bg-green-25",
    red: "hover:border-red-300 hover:bg-red-25",
    orange: "hover:border-orange-300 hover:bg-orange-25",
    indigo: "hover:border-indigo-300 hover:bg-indigo-25"
  };

  return (
    <div className="space-y-3">
      {/* Progress Indicator */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 text-white mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold">Navigation Progress</span>
          <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
            {items.findIndex(item => item.id === activeSection) + 1}/{items.length}
          </span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-white h-2 rounded-full transition-all duration-500 ease-out"
            style={{ 
              width: `${((items.findIndex(item => item.id === activeSection) + 1) / items.length) * 100}%` 
            }}
          />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="space-y-2">
        {items.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={(e) => handleScrollClick(e, item.id)}
              className={`
                flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-300 group w-full text-left
                ${isActive 
                  ? `${activeColorClasses[item.color as keyof typeof activeColorClasses]} border-l-4 shadow-md transform scale-[1.02]` 
                  : `border-gray-200 bg-white ${hoverColorClasses[item.color as keyof typeof hoverColorClasses]} hover:shadow-md hover:scale-[1.01]`
                }
              `}
            >
              {/* Number and Icon */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${isActive 
                    ? 'bg-white border-2 border-current' 
                    : `${colorClasses[item.color as keyof typeof colorClasses]}`
                  }
                `}>
                  {isActive ? <FaCheck className="text-current" /> : index + 1}
                </div>
                <div className={`
                  p-2 rounded-lg transition-colors duration-300
                  ${isActive ? 'bg-current/10' : 'bg-gray-100 group-hover:bg-gray-200'}
                `}>
                  <Icon className={`
                    text-lg transition-colors duration-300
                    ${isActive ? `text-${item.color}-600` : 'text-gray-600'}
                  `} />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={`
                    font-semibold transition-colors duration-300 truncate
                    ${isActive ? `text-${item.color}-700` : 'text-gray-800'}
                  `}>
                    {item.label}
                  </span>
                  <FaChevronRight className={`
                    text-xs transition-all duration-300 transform
                    ${isActive ? `text-${item.color}-500 translate-x-1` : 'text-gray-400 group-hover:text-gray-600'}
                  `} />
                </div>
                <p className={`
                  text-xs transition-colors duration-300 truncate
                  ${isActive ? `text-${item.color}-600` : 'text-gray-500'}
                `}>
                  {item.description}
                </p>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <div className={`
                  absolute right-3 w-2 h-2 rounded-full animate-pulse
                  bg-${item.color}-500
                `} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-4 border border-blue-200 mt-6">
        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Navigation Tips
        </h4>
        <div className="space-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
            <span>Click any section to jump directly</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span>Current section highlighted in blue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
            <span>Progress tracked automatically</span>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-gray-800 text-white py-3 rounded-xl hover:bg-gray-900 transition-colors duration-300 font-semibold flex items-center justify-center gap-2 mt-4 group"
      >
        <span className="transform group-hover:-translate-y-0.5 transition-transform">↑</span>
        Scroll to Top
      </button>
    </div>
  );
}