const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

let inMemoryToken = null;

export function setAuthToken(token) {
  inMemoryToken = token || null;
}

export function getAuthToken() {
  return inMemoryToken;
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (inMemoryToken) {
    headers.set("Authorization", `Bearer ${inMemoryToken}`);
  }
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  register: (payload) =>
    request("/api/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  me: () => request("/api/auth/me"),

  listServices: ({ category = "all", city = "all", search = "" } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (city && city !== "all") params.set("city", city);
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    return request(`/api/services${qs ? `?${qs}` : ""}`);
  },
  createService: (payload) =>
    request("/api/services", { method: "POST", body: JSON.stringify(payload) }),

  listBookings: () => request("/api/bookings"),
  pollBookings: (since) => {
    const qs = since ? `?since=${encodeURIComponent(since)}` : "";
    return request(`/api/bookings/poll${qs}`);
  },
  createBooking: (payload) =>
    request("/api/bookings", { method: "POST", body: JSON.stringify(payload) }),
  updateBookingStatus: (id, status) =>
    request(`/api/bookings/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  listBillers: () => request("/api/bills/billers"),
  inquireBill: (payload) =>
    request("/api/bills/inquire", { method: "POST", body: JSON.stringify(payload) }),
  payBill: (payload) =>
    request("/api/bills/pay", { method: "POST", body: JSON.stringify(payload) }),
  listMyBills: () => request("/api/bills/mine"),

  uploadFile: (file, scope = "article") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("scope", scope);
    return request("/api/uploads", { method: "POST", body: formData });
  },
};
