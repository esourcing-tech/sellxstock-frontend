import Link from "next/link";
import {
  FaFileContract,
  FaShieldAlt,
  FaExclamationTriangle,
  FaUserLock,
  FaInfoCircle,
  FaIndustry,
  FaBuilding,
  FaWarehouse,
  FaHandshake,
  FaBalanceScale,
  FaSync,
  FaEnvelope,
  FaGlobe,
  FaCog,
  FaHardHat,
  FaCertificate,
  FaTools,
  FaClipboardCheck,
  FaUsers,
  FaChartLine,
  FaMobileAlt,
  FaSearch,
  FaBan,
  FaGavel,
  FaLock,
  FaEye,
  FaDatabase,
  FaRocket,
} from "react-icons/fa";



interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  canonical?: string;
}

export const metadata = {
  title: "Terms & Conditions | SellXStock",

  description:
    "Read SellXStock’s Terms & Conditions covering platform usage, user rules, privacy, liability, dispute handling, and compliance for secure industrial scrap trading.",

  metadataBase: new URL("https://www.sellxstock.com"),

  alternates: {
    canonical: "https://www.sellxstock.com/terms-and-conditions",
  },

  openGraph: {
    title: "Terms & Conditions | SellXStock",
    description:
      "SellXStock Terms & Conditions covering platform rules, user responsibilities, privacy, liability, and compliance for secure industrial scrap trading.",
    url: "https://www.sellxstock.com/terms-and-conditions",
    siteName: "SellXStock",
    type: "website",
    images: [
      {
        url: "https://www.sellxstock.com/og-terms.jpg",
        width: 1200,
        height: 630,
        alt: "SellXStock Terms & Conditions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | SellXStock",
    description:
      "SellXStock Terms & Conditions covering platform rules, privacy, liability and industrial compliance.",
    images: ["https://www.sellxstock.com/og-terms.jpg"],
  },
};



// Reusable Section Component
type TermsSectionProps = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  gradient: string;
  children: React.ReactNode;
};

const TermsSection = ({
  id,
  title,
  subtitle,
  icon: Icon,
  gradient,
  children,
}: TermsSectionProps) => (
  <section id={id} className="mb-12 md:mb-16 scroll-mt-24 md:scroll-mt-32">
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 md:mb-8">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className={`absolute inset-0 ${gradient} rounded-2xl blur-md opacity-20 animate-pulse`}
          ></div>
          <div
            className={`relative ${
              gradient.replace("bg-", "bg-gradient-to-br from-").split(" ")[0]
            } to-${
              gradient.split("-")[1]
            }-600 p-3 md:p-4 rounded-2xl shadow-lg`}
          >
            <Icon className="text-xl md:text-2xl text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
            {title}
          </h2>
          <p className="text-gray-600 mt-1 text-sm md:text-base">{subtitle}</p>
        </div>
      </div>
    </div>
    {children}
  </section>
);

// Reusable Info Card Component
type InfoCardProps = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  badges?: string[];
  gradient?: string;
  borderColor?: string;
  dotColor?: string;
};

const InfoCard = ({
  icon: Icon,
  title,
  description,
  badges = [],
  gradient = "from-blue-50 to-blue-100/50",
  borderColor = "border-blue-200/60",
  dotColor = "bg-blue-400",
}: InfoCardProps) => (
  <div
    className={`relative bg-gradient-to-br ${gradient} p-4 md:p-6 rounded-2xl border ${borderColor} shadow-lg hover:shadow-xl transition-all duration-300 group w-full`}
  >
    <div
      className={`absolute top-3 md:top-4 right-3 md:right-4 w-2 h-2 md:w-3 md:h-3 ${dotColor} rounded-full animate-pulse`}
    ></div>

    <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
      <div className="bg-white p-2 md:p-3 rounded-xl border border-gray-200 shadow-sm flex-shrink-0">
        <Icon className="text-gray-700 text-lg md:text-xl" />
      </div>
      <h3 className="font-bold text-gray-900 text-base md:text-lg leading-tight">
        {title}
      </h3>
    </div>

    <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-3 md:mb-4">
      {description}
    </p>

    {badges.length > 0 && (
      <div className="flex flex-wrap gap-1 md:gap-2">
        {badges.map((badge, index) => (
          <span
            key={index}
            className="bg-white/80 text-gray-700 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium border border-gray-300"
          >
            {badge}
          </span>
        ))}
      </div>
    )}
  </div>
);

export default function TermsPage() {
  return (
    <>
     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-gray-50/30">
        {/* Premium Industrial Header */}
        <div className="relative bg-gradient-to-r from-gray-900 via-blue-900 to-slate-900 text-white overflow-hidden">
          {/* Industrial Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(30deg, transparent 49%, currentColor 50%, transparent 51%),
                linear-gradient(-30deg, transparent 49%, currentColor 50%, transparent 51%)
              `,
              backgroundSize: "60px 60px",
            }}
          ></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-center">
              {/* Premium Icon Container */}
              <div className="flex justify-center mb-6 md:mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-3xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/20 shadow-2xl">
                    <FaFileContract className="text-4xl md:text-6xl text-white" />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-4 h-4 md:w-6 md:h-6 bg-amber-400 rounded-full animate-bounce"></div>
                  <div className="absolute -bottom-1 -left-1 md:-bottom-2 md:-left-2 w-3 h-3 md:w-4 md:h-4 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent px-4">
                Terms & Conditions
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed px-4">
                Industrial-Grade Protocols for MEP Material Trading on
                SellxStock Platform
              </p>

              {/* Premium Badges */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 md:mt-8 px-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
                  <span className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                    <FaHardHat className="text-amber-400 text-sm md:text-base" />
                    Industrial Grade
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
                  <span className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                    <FaShieldAlt className="text-green-400 text-sm md:text-base" />
                    Secure Platform
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
                  <span className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                    <FaTools className="text-cyan-400 text-sm md:text-base" />
                    MEP Materials
                  </span>
                </div>
              </div>

              {/* Industrial Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12 max-w-2xl mx-auto px-4">
                {[
                  {
                    label: "MEP Categories",
                    value: "12+",
                    color: "border-blue-400",
                  },
                  {
                    label: "Secure Process",
                    value: "100%",
                    color: "border-green-400",
                  },
                  { label: "Verified", value: "✓", color: "border-purple-400" },
                  {
                    label: "Support",
                    value: "24/7",
                    color: "border-amber-400",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center bg-white/5 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="text-lg md:text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-blue-200 text-xs md:text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 -mt-6 md:-mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Navigation Sidebar */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="sticky top-4 md:top-8 bg-white rounded-2xl shadow-lg border border-gray-200/60 p-4 md:p-6 backdrop-blur-sm">
                <h3 className="font-bold text-gray-900 text-base md:text-lg mb-3 md:mb-4 flex items-center gap-2">
                  <FaSearch className="text-blue-600 text-sm md:text-base" />
                  Quick Navigation
                </h3>
                <nav className="space-y-1 md:space-y-2">
                  {[
                    {
                      id: "purpose",
                      label: "Platform Purpose",
                      icon: FaIndustry,
                    },
                    {
                      id: "listings",
                      label: "Product Listings",
                      icon: FaBuilding,
                    },
                    {
                      id: "user-accounts",
                      label: "User Accounts",
                      icon: FaUsers,
                    },
                    {
                      id: "enquiries",
                      label: "Business Enquiries",
                      icon: FaHandshake,
                    },
                    {
                      id: "intellectual",
                      label: "Intellectual Property",
                      icon: FaCertificate,
                    },
                    {
                      id: "liability",
                      label: "Liability",
                      icon: FaBalanceScale,
                    },
                    { id: "contact", label: "Contact", icon: FaEnvelope },
                  ].map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="flex items-center gap-2 md:gap-3 px-2 md:px-3 py-2 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group text-sm md:text-base"
                    >
                      <item.icon className="text-gray-400 group-hover:text-blue-600 w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                      <span className="font-medium text-xs md:text-sm truncate">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Premium Main Content */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl border border-gray-200/60 overflow-hidden backdrop-blur-sm">
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Premium Introduction */}
                  <section className="mb-12 md:mb-16">
                    <div className="relative bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border-l-4 border-blue-500 p-4 md:p-6 lg:p-8 rounded-2xl shadow-lg overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-5"
                        style={{
                          backgroundImage: `radial-gradient(circle at 25px 25px, #3b82f6 2px, transparent 0)`,
                          backgroundSize: "50px 50px",
                        }}
                      ></div>
                      <div className="relative">
                        <p className="text-gray-800 text-base md:text-lg leading-relaxed font-medium">
                          Welcome to{" "}
                          <strong className="text-blue-700 bg-blue-100 px-2 py-1 rounded text-sm md:text-base">
                            SellxStock
                          </strong>{" "}
                          — the premier industrial platform connecting
                          businesses with quality excess, scrap, and surplus
                          materials in the mechanical, electrical, and plumbing
                          (MEP) sectors.
                        </p>
                        <p className="text-gray-700 mt-3 md:mt-4 flex items-start gap-2 text-sm md:text-base">
                          <FaGlobe className="text-blue-500 mt-1 flex-shrink-0" />
                          <span>
                            By accessing our platform at{" "}
                            <a
                              href="https://www.sellxstock.com"
                              className="text-blue-600 underline font-semibold hover:text-blue-700 transition-colors"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              www.sellxstock.com
                            </a>
                            , you acknowledge and agree to these professional
                            terms governing industrial material trading.
                          </span>
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Platform Purpose Section */}
                  <TermsSection
                    id="purpose"
                    title="1. Platform Purpose & Scope"
                    subtitle="Industrial Material Trading Framework"
                    icon={FaIndustry}
                    gradient="bg-blue-500"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                      <InfoCard
                        icon={FaWarehouse}
                        title="Industrial Catalogue"
                        description="Comprehensive digital catalogue showcasing MEP materials, equipment, and industrial components for business procurement with detailed technical specifications."
                        badges={["Quality Control", "Technical Specs"]}
                      />
                      <InfoCard
                        icon={FaHandshake}
                        title="Business Enquiries"
                        description="Professional enquiry system for businesses to request quotations and technical specifications for industrial materials with secure communication channels."
                        gradient="from-green-50 to-green-100/50"
                        borderColor="border-green-200/60"
                        dotColor="bg-green-400"
                        badges={["Secure Communication", "Quotation System"]}
                      />
                    </div>

                    {/* MVP Notice */}
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50/50 border-l-4 border-amber-400 p-4 md:p-6 rounded-2xl shadow-lg">
                      <div className="flex items-start gap-3 md:gap-4">
                        <div className="bg-amber-100 p-2 md:p-3 rounded-xl border border-amber-300 flex-shrink-0">
                          <FaExclamationTriangle className="text-amber-600 text-lg md:text-xl" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-amber-800 mb-2 text-base md:text-lg">
                            MVP Platform Notice
                          </h4>
                          <p className="text-amber-700 text-xs md:text-sm leading-relaxed">
                            This is an MVP platform focusing on product
                            discovery and enquiry management. Direct
                            transactions occur offline between verified
                            businesses with full quality assurance protocols.
                          </p>
                        </div>
                      </div>
                    </div>
                  </TermsSection>

                  {/* Product Listings Section */}
                  <TermsSection
                    id="listings"
                    title="2. Product Listings & Accuracy"
                    subtitle="Inventory Management & Verification"
                    icon={FaBuilding}
                    gradient="bg-purple-500"
                  >
                    <div className="space-y-4 md:space-y-6">
                      <div className="relative bg-white border border-gray-200 rounded-2xl p-4 md:p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-4 md:gap-6">
                          <div className="bg-purple-100 p-3 md:p-4 rounded-2xl border border-purple-300 shadow-sm group-hover:scale-105 transition-transform duration-300 flex-shrink-0 self-start">
                            <FaLock className="text-purple-600 text-xl md:text-2xl" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 text-lg md:text-xl mb-2 md:mb-3">
                              Admin-Managed Listings
                            </h3>
                            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                              All industrial product data, technical
                              specifications, and imagery are curated and
                              uploaded by authorized SellxStock administrators.
                              Third-party sellers cannot directly list products
                              on the platform, ensuring quality control and
                              standardization.
                            </p>
                            <div className="flex flex-wrap gap-2 md:gap-4 mt-3 md:mt-4">
                              <span className="bg-purple-100 text-purple-700 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium border border-purple-300">
                                Quality Control
                              </span>
                              <span className="bg-blue-100 text-blue-700 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium border border-blue-300">
                                Standardized Data
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <InfoCard
                        icon={FaExclamationTriangle}
                        title="Accuracy Disclaimer"
                        description="While we maintain rigorous quality control, SellxStock does not guarantee real-time availability, pricing accuracy, or condition verification of listed industrial materials."
                        gradient="from-yellow-50 to-amber-50/50"
                        borderColor="border-yellow-200/60"
                        dotColor="bg-yellow-400"
                        badges={["Material Availability", "Technical Specs"]}
                      />

                      <InfoCard
                        icon={FaUserLock}
                        title="Business Confidentiality"
                        description="Seller identities and company information remain confidential throughout the platform. All business communications are managed through SellxStocks secure admin interface with encrypted data transmission."
                        gradient="from-blue-50 to-cyan-50/50"
                        borderColor="border-blue-200/60"
                        dotColor="bg-blue-400"
                        badges={["Encrypted", "Secure"]}
                      />
                    </div>
                  </TermsSection>

                  {/* User Accounts Section */}
                  <TermsSection
                    id="user-accounts"
                    title="3. User Accounts & Registration"
                    subtitle="Professional Account Management"
                    icon={FaUsers}
                    gradient="bg-green-500"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <InfoCard
                        icon={FaClipboardCheck}
                        title="Business Verification"
                        description="All user accounts require business verification. Professional credentials, company registration, and industrial certifications may be requested for platform access."
                        badges={["Business Only", "Verified Accounts"]}
                      />
                      <InfoCard
                        icon={FaShieldAlt}
                        title="Account Security"
                        description="Users are responsible for maintaining account confidentiality and security. Immediate notification required for unauthorized access or security breaches."
                        gradient="from-red-50 to-red-100/50"
                        borderColor="border-red-200/60"
                        dotColor="bg-red-400"
                        badges={["Secure Access", "Immediate Notification"]}
                      />
                    </div>
                  </TermsSection>

                  {/* Business Enquiries Section */}
                  <TermsSection
                    id="enquiries"
                    title="4. Business Enquiries & Communications"
                    subtitle="Professional Communication Protocol"
                    icon={FaHandshake}
                    gradient="bg-indigo-500"
                  >
                    <div className="space-y-4 md:space-y-6">
                      <InfoCard
                        icon={FaEnvelope}
                        title="Enquiry Management"
                        description="All business enquiries are routed through SellxStock's secure admin system. Direct contact between buyers and sellers is managed through approved channels only."
                        badges={["Secure Routing", "Approved Channels"]}
                      />

                      <div className="bg-gradient-to-r from-green-50 to-emerald-50/50 border-l-4 border-green-500 p-4 md:p-6 rounded-2xl">
                        <h4 className="font-semibold text-green-800 mb-2 md:mb-3 flex items-center gap-2 text-base md:text-lg">
                          <FaChartLine className="text-green-600" />
                          Response Time Commitment
                        </h4>
                        <p className="text-green-700 text-xs md:text-sm">
                          SellxStock commits to acknowledging all business
                          enquiries within 24 business hours and providing
                          substantive responses within 72 business hours.
                        </p>
                      </div>
                    </div>
                  </TermsSection>

                  {/* Intellectual Property Section */}
                  <TermsSection
                    id="intellectual"
                    title="5. Intellectual Property Rights"
                    subtitle="Content Ownership & Usage"
                    icon={FaCertificate}
                    gradient="bg-amber-500"
                  >
                    <InfoCard
                      icon={FaEye}
                      title="Platform Content"
                      description="All platform content, including product data, imagery, technical specifications, and proprietary algorithms, are owned by SellxStock or licensed from partners. Unauthorized reproduction is prohibited."
                      badges={["Ownership", "Licensed Content"]}
                    />
                  </TermsSection>

                  {/* Liability Section */}
                  <TermsSection
                    id="liability"
                    title="6. Liability & Disclaimers"
                    subtitle="Professional Responsibility Framework"
                    icon={FaBalanceScale}
                    gradient="bg-red-500"
                  >
                    <div className="space-y-4 md:space-y-6">
                      <InfoCard
                        icon={FaExclamationTriangle}
                        title="Transaction Responsibility"
                        description="SellxStock facilitates connections but assumes no liability for actual transactions, product quality, delivery, or payment disputes between businesses."
                        gradient="from-red-50 to-red-100/50"
                        borderColor="border-red-200/60"
                        dotColor="bg-red-400"
                        badges={["Connection Only", "No Transaction Liability"]}
                      />

                      <div className="bg-gradient-to-r from-gray-50 to-gray-100/50 border border-gray-300 p-4 md:p-6 rounded-2xl">
                        <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-base md:text-lg">
                          Industrial Material Specifics
                        </h4>
                        <ul className="text-gray-700 text-xs md:text-sm space-y-1 md:space-y-2">
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                            Materials may show signs of industrial use or aging
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                            Technical specifications subject to verification
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                            Availability subject to prior sale without notice
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TermsSection>

                  {/* Premium Contact Section */}
                  <section
                    id="contact"
                    className="mb-8 scroll-mt-24 md:scroll-mt-32"
                  >
                    <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 text-white overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: `radial-gradient(circle at 20% 80%, #ffffff 2px, transparent 0)`,
                          backgroundSize: "30px 30px",
                        }}
                      ></div>
                      <div className="relative">
                        <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">
                          Industrial Business Support
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaEnvelope className="text-xl md:text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-2 md:mb-3 text-sm md:text-lg">
                              Email Support
                            </h3>
                            <a
                              href="mailto:stocksell2025@gmail.com"
                              className="text-blue-100 hover:text-white transition-colors duration-300 font-medium text-xs md:text-sm break-all"
                            >
                              stocksell2025@gmail.com
                            </a>
                          </div>
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaGlobe className="text-xl md:text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-2 md:mb-3 text-sm md:text-lg">
                              Platform
                            </h3>
                            <a
                              href="https://www.sellxstock.com"
                              className="text-blue-100 hover:text-white transition-colors duration-300 font-medium text-xs md:text-sm break-all"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              www.sellxstock.com
                            </a>
                          </div>
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaIndustry className="text-xl md:text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-2 md:mb-3 text-sm md:text-lg">
                              Response Time
                            </h3>
                            <p className="text-blue-100 font-medium text-xs md:text-sm">
                              24-48 Business Hours
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Final Notice */}
                  <div className="text-center mt-8 md:mt-12 p-6 md:p-8 bg-gradient-to-r from-gray-50 to-blue-50/30 rounded-2xl border border-gray-200">
                    <FaRocket className="text-3xl md:text-4xl text-blue-600 mx-auto mb-3 md:mb-4" />
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">
                      Ready to Transform Your Industrial Procurement?
                    </h3>
                    <p className="text-gray-600 mb-4 md:mb-6 max-w-2xl mx-auto text-sm md:text-base">
                      Join leading businesses using SellxStock to streamline
                      their MEP material sourcing and surplus management.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 md:px-8 md:py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 text-sm md:text-base"
                    >
                      Get Started Today
                      <FaRocket className="w-3 h-3 md:w-4 md:h-4" />
                    </Link>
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
