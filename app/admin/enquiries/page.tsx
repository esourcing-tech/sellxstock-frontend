"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FiTrash2, FiExternalLink } from "react-icons/fi";

interface IEnquiry {
  id: string;
  productId: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<IEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const limit = 10;

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/enquiries?page=${page}&limit=${limit}&search=${search}`
      );
      setEnquiries(res.data.data);
      setTotal(res.data.meta.total);
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
      toast.error("Failed to fetch enquiries!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/enquiries/${id}`);
      toast.success("Enquiry deleted successfully");
      fetchEnquiries();
    } catch (err) {
      console.error("Failed to delete enquiry:", err);
      toast.error("Failed to delete enquiry");
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [page, search]);

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-6">
        📩 User Enquiries
      </h1>

      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 text-gray-700 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder-gray-400 transition duration-200"
        />
      </div>

      {/* Conditional Rendering */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-lg text-gray-500">Loading enquiries...</p>
        </div>
      ) : enquiries.length === 0 ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-lg text-gray-500">No enquiries found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className="bg-white shadow-lg rounded-2xl p-5 border border-gray-200 hover:shadow-xl transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                {/* Enquiry Details */}
                <div className="flex-1">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                    {enquiry.name}
                    <span className="text-xs md:text-sm text-gray-500 ml-2">
                      ({new Date(enquiry.createdAt).toLocaleDateString()})
                    </span>
                  </h2>
                  <p className="text-sm text-gray-600 break-words">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="text-blue-500 hover:underline"
                    >
                      {enquiry.email}
                    </a>
                  </p>

                  <p className="text-md text-gray-700">
                    Phone: {enquiry.phone}
                  </p>
                  {enquiry.message && (
                    <div className="mt-3 p-3 bg-gray-100 rounded-lg border-l-4 border-gray-300">
                      <p className="text-sm text-gray-700">{enquiry.message}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap md:flex-nowrap gap-2 mt-4 md:mt-0">
                  <a
                    href={`/products/${enquiry.productId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center md:justify-start gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md text-sm whitespace-nowrap"
                  >
                    <FiExternalLink /> View Product
                  </a>
                  <button
                    onClick={() => handleDelete(enquiry.id)}
                    className="flex items-center justify-center md:justify-start gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-md text-sm whitespace-nowrap"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
            >
              Prev
            </button>
            <span className="text-gray-700 text-sm md:text-base">
              Page {page} of {Math.ceil(total / limit)}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= Math.ceil(total / limit)}
              className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
