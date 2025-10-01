"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";
// import { apiGet } from "../../lib/api";
import { Search } from "lucide-react";
import { useSearch } from "./context/SearchContext";
import { locationDataIndiaCity } from "@/utils/locationData";

interface Product {
  productId: string;
  name: string;
  category: string;
  subCategory: string;
  specification?: string;
  description?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
}

interface SubCategory {
  name: string;
  href: string;
}

interface Category {
  name: string;
  subcategories: SubCategory[];
}

const categories: Category[] = [
  {
    name: "Steel",
    subcategories: [
      { name: "Mild Steel", href: "/products/category/steel/Mild-Steel" },
      { name: "Stainless Steel", href: "/products/category/steel/Stainless-Steel" },
      { name: "Carbon Steel", href: "/products/category/steel/Carbon-Steel" },
      { name: "Alloy Steel", href: "/products/category/steel/Alloy-Steel" },
      { name: "Steel Rods", href: "/products/category/steel/Steel-Rods" },
      { name: "Steel Sheets", href: "/products/category/steel/Steel-Sheets" },
      { name: "Steel Coils", href: "/products/category/steel/Steel-Coils" },
      { name: "Steel Beams", href: "/products/category/steel/Steel-Beams" },
      { name: "Steel Channels", href: "/products/category/steel/Steel-Channels" },
    ],
  },
  {
    name: "Cement",
    subcategories: [
      { name: "OPC Cement", href: "/products/category/cement/OPC-Cement" },
      { name: "PPC Cement", href: "/products/category/cement/PPC-Cement" },
      { name: "White Cement", href: "/products/category/cement/White-Cement" },
      { name: "Ready Mix Concrete", href: "/products/category/cement/Ready-Mix-Concrete" },
      { name: "Clinker", href: "/products/category/cement/Clinker" },
    ],
  },
  {
    name: "Electrical",
    subcategories: [
      { name: "Wires", href: "/products/category/electrical/Wires" },
      { name: "Cables", href: "/products/category/electrical/Cables" },
      { name: "Switches", href: "/products/category/electrical/Switches" },
      { name: "Transformers", href: "/products/category/electrical/Transformers" },
      { name: "Circuit Breakers", href: "/products/category/electrical/Circuit-Breakers" },
      { name: "Panels", href: "/products/category/electrical/Panels" },
      { name: "Motors", href: "/products/category/electrical/Motors" },
    ],
  },
  {
    name: "Pipes",
    subcategories: [
      { name: "MS Pipes", href: "/products/category/pipes/MS-Pipes" },
      { name: "SS Pipes", href: "/products/category/pipes/SS-Pipes" },
      { name: "PVC Pipes", href: "/products/category/pipes/PVC-Pipes" },
      { name: "HDPE Pipes", href: "/products/category/pipes/HDPE-Pipes" },
      { name: "Copper", href: "/products/category/pipes/Copper" },
      { name: "Aluminium", href: "/products/category/pipes/Aluminium" },
    ],
  },
  
];


const Navbar = () => {
  const [query, setQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState({ lat: 0, lng: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [hoverCategory, setHoverCategory] = useState<string | null>(null);
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const [locationSuggestions, setLocationSuggestions] = useState<
    typeof locationDataIndiaCity
  >([]);
  const { setSearchQuery, setLocation: setGlobalLocation } = useSearch();
  const [input, setInput] = useState("");
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(input); // apply search globally
    setFilteredProducts([]); // hide suggestions after click
  };

  const handleSuggestionClick = (productName: string) => {
    setInput(productName); // update input value
    setSearchQuery(productName); // update global search
    setFilteredProducts([]); // hide suggestions
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = `/products?page=1&limit=10`;
        if (query) url += `&q=${encodeURIComponent(query)}`;
        if (location) url += `&location=${encodeURIComponent(location)}`;
        if (coords.lat && coords.lng)
          url += `&lat=${coords.lat}&lng=${coords.lng}`;

        // const data = await apiGet<{ items: Product[] }>(url);
        const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
          cache: "no-store",
        }).then((res) => res.json());
        setProducts(data.items || []);

        // agar query likha hai toh top 5 products suggestion dikhana
        if (query.trim() !== "") {
          const filtered = data.items.filter((p: Product) =>
            p.name.toLowerCase().includes(query.toLowerCase())
          );
          setFilteredProducts(filtered.slice(0, 5));
        } else {
          setFilteredProducts([]);
        }
      } catch (err) {
        console.error(err);
      }
    };

    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
  }, [coords,query, location]);

  const handleInputChange = (value: string) => {
    setInput(value);

    if (value.trim() === "") {
      setFilteredProducts([]);
      setSearchQuery(""); // reset global search
    } else {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredProducts(filtered.slice(0, 5));
    }
  };

  const handleInputChangeLocation = (value: string) => {
    setLocation(value);

    if (value.trim() === "") {
      setLocationSuggestions([]);
      setCoords({lat:0, lng:0})
      setGlobalLocation('');
    } else {
      const filtered = locationDataIndiaCity.filter((loc) =>
        loc.name.toLowerCase().includes(value.toLowerCase())
      );
      setLocationSuggestions(filtered); // show matches

       const match = filtered.find(
      (loc) => loc.name.toLowerCase() === value.toLowerCase()
    );
    if (match) {
      setCoords({ lat: match.lat, lng: match.lng });
      setGlobalLocation(match.name); // global filter me set karo
    }
    }
  };

  // Google Places selection
  const handlePlacesChanged = () => {
    const places = searchBoxRef.current?.getPlaces();
    if (places && places.length > 0) {
      const place = places[0];
      const lat = place.geometry?.location?.lat() || 0;
      const lng = place.geometry?.location?.lng() || 0;
      setLocation(place.formatted_address || "");
      let city = "";
    const cityComponent = place.address_components?.find((c) =>
      c.types.includes("locality")
    );
    if (cityComponent) {
      city = cityComponent.long_name;
    } else {
      // fallback -> full formatted address
      city = place.formatted_address || "";
    }
      setLocation(city); // input me city dikhao
      setCoords({ lat, lng }); // coords set karo
      setGlobalLocation(city); // context me bhi store karo
    }
  };

  const handleLogoClick = () => {
    setSearchQuery(""); // reset query
    setLocation(""); // reset location
  };

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}
      libraries={["places"]}
    >
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full bg-gray-100 shadow-md sticky top-0 z-50 "
      >
        <div className="max-w-full flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div>
            <Link
              href="/"
              onClick={handleLogoClick}
              className="text-2xl font-bold text-gray-800"
            >
              MyStore
            </Link>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center justify-center gap-8">
            <div
              className="relative group"
              onMouseLeave={() => setHoverCategory(null)}
            >
              <button className="cursor-pointer text-gray-800 hover:text-gray-600 transition">
                Products
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 bg-white text-gray-800 rounded-md shadow-lg group-hover:block hidden min-w-[250px]">
                <div className="flex gap-2 px-2 py-1 overflow-x-auto whitespace-nowrap">
                  {categories.map((category) => (
                    <div
                      key={category.name}
                      className="flex gap-2 overflow-hidden whitespace-nowrap hover:bg-gray-100 cursor-pointer"
                      onMouseEnter={() => setHoverCategory(category.name)}
                    >
                      <Link
                        href={`/products/category/${category.name}`}
                        className="px-3 py-2 hover:text-gray-500 whitespace-nowrap"
                      >
                        {category.name}
                      </Link>

                      {/* Subcategories */}
                      {hoverCategory === category.name && (
                        <div className="absolute top-full left-0 ml-1 bg-white shadow-lg rounded min-w-[350px] z-50">
                          {category.subcategories.map((subcategory) => (
                            <Link
                              key={`${category.name}-${subcategory.name}`}
                              href={subcategory.href}
                              className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                            >
                              {subcategory.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/about"
              className="text-gray-800 hover:text-gray-600 transition"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-800 hover:text-gray-600 transition"
            >
              Contact
            </Link>
          </div>

          {/* Search & Location */}
          <div className="flex items-center gap-4 justify-end">
            {/* Search with suggestions */}

            <div className="relative flex-1">
              {/* Input with search icon */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                {/* <input
                  type="text"
                  placeholder="Search product..."
                  value={query}
                  onChange={(e) => {
                    const value = e.target.value;
                    setQuery(value);

                    // Filter products dynamically for suggestions
                    if (value.trim() === "") {
                      setFilteredProducts([]);
                    } else {
                      const filtered = products.filter((p) =>
                        p.name.toLowerCase().includes(value.toLowerCase())
                      );
                      setFilteredProducts(filtered.slice(0, 5)); // show top 5 suggestions
                    }
                  }}

                        onChange={(e) => setInput(e.target.value)}
                  className="w-full border pl-10 pr-3 py-2 rounded-lg text-gray-800 focus:ring-blue-500"
                /> */}

                <form onSubmit={handleSubmit}>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search product..."
                      value={input}
                      onChange={(e) => handleInputChange(e.target.value)}
                      className="w-full border pl-10 pr-3 py-2 rounded-lg text-gray-800 focus:ring-blue-500"
                    />
                    {filteredProducts.length > 0 && (
                      <ul className="absolute z-50 top-full left-0 w-full bg-white border rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto">
                        {filteredProducts.map((p) => (
                          <li
                            key={p.productId}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                            onClick={() => handleSuggestionClick(p.name)}
                          >
                            {p.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </form>
              </div>
            </div>

            <div className="relative w-40">
              <StandaloneSearchBox
                onLoad={(ref) => (searchBoxRef.current = ref)}
                onPlacesChanged={handlePlacesChanged}
              >
                <input
                  type="text"
                  placeholder="Enter location..."
                  value={location}
                  onChange={(e) => handleInputChangeLocation(e.target.value)}
                  className="w-full rounded-xl border border-gray-600 text-gray-800 placeholder-gray-400 px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </StandaloneSearchBox>
              <MapPin
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />

              {locationSuggestions.length > 0 && (
                <ul className="absolute z-50 top-full left-0 w-full bg-white border rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto">
                  {locationSuggestions.map((loc) => (
                    <li
                      key={loc.id}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setLocation(loc.name); // local input
                        setGlobalLocation(loc.name); // global context
                        setLocationSuggestions([]); // hide dropdown
                      }}
                    >
                      {loc.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
             

          </div>
        </div>
      </motion.nav>
    </LoadScript>
  );
};

export default Navbar;
