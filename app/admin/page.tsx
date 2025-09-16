"use client";

import { Suspense } from "react";
import AdminEditPage from "./AdminEditPage";

export default function AdminPageWrapper() {
  return (
    <Suspense fallback={<div>Loading Admin Page...</div>}>
      <AdminEditPage />
    </Suspense>
  );
}
