"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Loading from "./Loading/loading"

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  address: string;
}

const ProductSearch = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // fetch products function
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}`, {
        params: {
          q: search || undefined,
          city: location || undefined,
          page: 1,
          limit: 10,
        },
      });
      console.log(res ,"ishaqueee")
      setProducts(res.data.items || []); //  backend "items" return karta hai
      console.log(res.data ,"ishaqueee")
      console.log("API Response =>", res.data);
console.log("Products =>", res.data.items);

    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // re-fetch on search/location change
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 500); // debounce for smooth typing
    return () => clearTimeout(delayDebounce);
  }, [search, location]);

  return (
    <div className="p-6">
      <div className="flex gap-4 mb-6"> {/* Search and Location filter */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-72 rounded-xl border border-gray-600 bg-gray-700 text-white placeholder-gray-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-52 rounded-xl border border-gray-600 bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">All Locations</option>
          <option value="mumbai">Mumbai</option>
          <option value="thane">Thane</option>
          <option value="pune">Pune</option>
        </select>
      </div>

      {/* Product results */}
      {loading ? (
        <Loading />
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-gray-800 rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              <Image
                src={p.imageUrl}
                alt={p.name}
                width={120}
                height={120}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="text-gray-400 text-sm">{p.description}</p>
              <p className="text-green-400 font-bold mt-2">₹{p.price}</p>
              <p className="text-gray-500 text-xs"> {p.address}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No products found.</p>
      )}
    </div>
  );
};

export default ProductSearch;
