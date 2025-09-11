// components/AdminOnly.tsx
"use client";

import React from "react";

export default function AdminOnly({ children }: { children: React.ReactNode }) {
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_FORM;

  //  Sirf admin ko form dikhega
  if (typeof window !== "undefined") {
    // Agar aapka browser ka user (admin) email match kare
    const userEmail = "ishaque9812@gmail.com";
    if (userEmail === adminEmail ) {
      return <>{children}</>; // form dikhao
    }
  }

  // Baaki sabko kuch bhi mat dikhao (form hidden)
  return null;
}
