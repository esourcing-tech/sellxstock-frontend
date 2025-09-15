// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
// console.log("API_BASE:", API_BASE);

// // Helper to build query string
// function buildQuery(params?: Record<string, string | number | boolean>): string {
//   if (!params) return "";
//   const query = new URLSearchParams();
//   Object.entries(params).forEach(([key, value]) => {
//     if (value !== undefined && value !== null && value !== "") {
//       query.append(key, String(value));
//     } 
//   });
//   return query.toString() ? `?${query.toString()}` : "";
// }

// export async function apiGet<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
//   const queryString = buildQuery(params);
//   const res = await fetch(`${API_BASE}${endpoint}${queryString}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//   });
//   if (!res.ok) throw new Error(`GET ${endpoint} failed`);
//   return res.json();
// }

// export async function apiPost<T, B = unknown>(endpoint: string, data: B): Promise<T> {
//   const res = await fetch(`${API_BASE}${endpoint}`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error(`POST ${endpoint} failed`);
//   return res.json();
// }

// export async function apiPatch<T, B = unknown>(endpoint: string, data: B): Promise<T> {
//   const res = await fetch(`${API_BASE}${endpoint}`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error(`PATCH ${endpoint} failed`);
//   return res.json();
// }

// export async function apiDelete<T>(endpoint: string): Promise<T> {
//   const res = await fetch(`${API_BASE}${endpoint}`, { method: "DELETE" });
//   if (!res.ok) throw new Error(`DELETE ${endpoint} failed`);
//   return res.json();
// }
