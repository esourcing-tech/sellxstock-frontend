"use client";

import { useEffect, useState } from "react";

const AdminOnly = ({ children }: { children: React.ReactNode }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Client pe hi render hoga
  }, []);

  if (!isClient) return null; // Server side kuch render mat karo

  //  Yaha apna role/permission check add karo
  const isAdmin = true; // ya localStorage/session se lao

  return isAdmin ? <>{children}</> : null;
}
export default AdminOnly