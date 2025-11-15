import HomeClient from "./components/HomeClient";

export const metadata = {
  metadataBase: new URL("https://www.sellxstock.com"),

  title: "SellXStock | Buy & Sell Industrial Scrap Materials",
  description:
    "Buy & sell verified industrial scrap materials, metals, machinery and MEP items across India. India’s most trusted B2B scrap marketplace.",

  alternates: {
    canonical: "https://www.sellxstock.com",
  },

  openGraph: {
    title: "SellXStock | Industrial Scrap Marketplace",
    description:
      "Buy & sell verified industrial scrap materials across India.",
    url: "https://www.sellxstock.com",
    type: "website",
    images: [
      {
        url: "https://www.sellxstock.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SellXStock Scrap Marketplace",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SellXStock | Industrial Scrap Marketplace",
    description:
      "Buy & sell verified industrial scrap materials across India.",
    images: ["https://www.sellxstock.com/og-image.jpg"],
  },
};


export default function Page() {
  return (
    <>
      {/* SERVER-SIDE H1 – SEO FIXED */}
      <h1 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mt-6 hidden">
        Buy & Sell Verified Industrial Scrap Materials in India
      </h1>

      {/* Client Component */}
      <HomeClient />
    </>
  );
}
