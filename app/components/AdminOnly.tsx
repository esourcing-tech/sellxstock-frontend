"use client";
import { useEffect, useState } from "react";
const DEFAULT_ADMINS = [
  "ishaque9812@gmail.com",
  "taslim.mulani@uneefy.com",
  "kiran.pailwan@uneefy.com",
];

const AdminOnly = ({ children ,allowedAdmins = DEFAULT_ADMINS,}: { children: React.ReactNode ; allowedAdmins?: string[] }) => {
  const [isClient, setIsClient] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
    
    //  Correct admin key check - screenshot according
    const adminKey = localStorage.getItem("adminKey");
    // console.log("Admin Key from localStorage:", adminKey); // Debugging

    if (adminKey && allowedAdmins.includes(adminKey)) {
      setIsAdmin(true);
    }
    
    setLoading(false);
  }, [allowedAdmins]);

  // Loading state
  if (!isClient || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Checking authorization...</div>
      </div>
    );
  }

  //  Agar admin nahi hai
  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 max-w-md w-full">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">Access Denied</h1>
           {/* <p>Found: {localStorage.getItem("adminKey") || "Not found"}</p> */}
          
          {/* Debug Info - Remove in production */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800 mt-4">
            <p className="font-semibold">Debug Info:</p>
            {/* <p>Expected: ishaque9812@gmail.com</p> */}
            {/* <p>Found: {localStorage.getItem("adminKey") || "Not found"}</p> */}
          </div>

          <button
            onClick={() => window.location.href = "/"}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  //  Agar admin hai
  return <>{children}</>;
};

export default AdminOnly;