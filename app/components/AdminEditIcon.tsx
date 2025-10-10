"use client";
import { useEffect, useState } from "react";
const DEFAULT_ADMINS = [
  "ishaque9812@gmail.com",
  "taslim.mulani@uneefy.com",
  "kiran.pailwan@uneefy.com",
];

const AdminEditIcon = ({ children ,allowedAdmins = DEFAULT_ADMINS,}: { children: React.ReactNode ; allowedAdmins?: string[] }) => {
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
      <div></div>
    );
  }

  //  Agar admin hai
  return <>{children}</>;
};

export default AdminEditIcon;