import EnquireForm from "../components/EnquireForm";
import { FaShieldAlt, FaClock, FaUsers, FaStar } from "react-icons/fa";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send Enquiry | SellXStock",
  description:
    "Send an enquiry and get competitive quotes from verified buyers within 24 hours. Best prices, fast responses, and trusted scrap trading marketplace.",
  metadataBase: new URL("https://www.sellxstock.com"),
  alternates: {
    canonical: "https://www.sellxstock.com/inquiry",
  },
  openGraph: {
    title: "Send Enquiry | SellXStock",
    description:
      "Connect with verified industrial scrap buyers and receive multiple competitive quotes instantly.",
    url: "https://www.sellxstock.com/inquiry",
    siteName: "SellXStock",
    images: [
      {
        url: "https://www.sellxstock.com/og-banner.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Send Enquiry | SellXStock",
    description:
      "Request quotes from verified buyers and get the best scrap prices instantly.",
    images: ["https://www.sellxstock.com/og-banner.jpg"],
  },
};

// ✅ Make it async — this is the key fix
export default async function EnquirePage({
  searchParams,
}: {
  searchParams?: Promise<{ productId?: string; slug?: string }>;
}) {
  // ✅ Await because Next.js types expect searchParams to be a Promise now
  const resolvedParams = await searchParams;
  const productId = resolvedParams?.productId ?? "";
  const slug = resolvedParams?.slug ?? "";

  const features = [
    {
      icon: <FaShieldAlt className="text-green-500" />,
      title: "Verified Sellers",
      description: "All our sellers are verified for authenticity",
    },
    {
      icon: <FaClock className="text-blue-500" />,
      title: "24h Response",
      description: "Get quotes within 24 hours",
    },
    {
      icon: <FaUsers className="text-purple-500" />,
      title: "Multiple Quotes",
      description: "Receive competitive offers",
    },
    {
      icon: <FaStar className="text-yellow-500" />,
      title: "Best Prices",
      description: "Guaranteed competitive pricing",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Get Competitive <span className="text-green-600">Quotes</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Connect with verified buyers and get the best prices for your industrial scrap materials.
            Multiple quotes delivered within 24 hours.
          </p>

          <div className="max-w-md mx-auto">
            <EnquireForm productId={productId} slug={slug} variant="inline" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <div className="text-2xl">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get the Best Price for Your Scrap?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied sellers who trust SellXStock
          </p>

          <div className="flex justify-center">
            <EnquireForm productId={productId} slug={slug} variant="inline" />
          </div>

          <div className="mt-6">
            <EnquireForm productId="inquiry" slug="inquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}
