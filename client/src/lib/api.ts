const API_BASE = "/api";

let sessionId: string | null = localStorage.getItem("sessionId");

export function setSessionId(id: string | null) {
  sessionId = id;
  if (id) {
    localStorage.setItem("sessionId", id);
  } else {
    localStorage.removeItem("sessionId");
  }
}

export function getSessionId() {
  return sessionId;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  if (sessionId) {
    headers["Authorization"] = `Bearer ${sessionId}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// Auth
export const auth = {
  register: (data: { phone: string; password: string; name: string; role: string }) =>
    fetchAPI("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data: { phone: string; password: string }) =>
    fetchAPI("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  logout: () => fetchAPI("/auth/logout", { method: "POST" }),
  me: () => fetchAPI("/auth/me"),
};

// Providers
export const providers = {
  list: (params?: { category?: string; city?: string }) => {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.city) query.set("city", params.city);
    return fetchAPI(`/providers?${query}`);
  },
  search: (params: {
    q?: string;
    categories?: string[];
    minPrice?: number;
    maxPrice?: number;
    city?: string;
    sortBy?: string;
  }) => {
    const query = new URLSearchParams();
    if (params.q) query.set("q", params.q);
    if (params.categories?.length) query.set("categories", params.categories.join(","));
    if (params.minPrice !== undefined) query.set("minPrice", String(params.minPrice));
    if (params.maxPrice !== undefined) query.set("maxPrice", String(params.maxPrice));
    if (params.city) query.set("city", params.city);
    if (params.sortBy) query.set("sortBy", params.sortBy);
    return fetchAPI(`/providers/search?${query}`);
  },
  get: (id: string) => fetchAPI(`/providers/${id}`),
  create: (data: any) =>
    fetchAPI("/providers", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getMyProfile: () => fetchAPI("/providers/me/profile"),
  update: (data: any) =>
    fetchAPI("/providers/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

// Services
export const services = {
  listByProvider: (providerId: string) => fetchAPI(`/providers/${providerId}/services`),
  getByProvider: (providerId: string) => fetchAPI(`/providers/${providerId}/services`),
  create: (data: any) =>
    fetchAPI("/services", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    fetchAPI(`/services/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchAPI(`/services/${id}`, {
      method: "DELETE",
    }),
};

// Availability
export const availability = {
  listByProvider: (providerId: string) => fetchAPI(`/providers/${providerId}/availability`),
  getMySchedule: () => fetchAPI("/availability/me"),
  create: (data: { dayOfWeek: number; startTime: string; endTime: string }) =>
    fetchAPI("/availability", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: { startTime: string; endTime: string }) =>
    fetchAPI(`/availability/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchAPI(`/availability/${id}`, {
      method: "DELETE",
    }),
};

// Bookings
export const bookings = {
  list: () => fetchAPI("/bookings"),
  getProviderBookings: () => fetchAPI("/bookings/provider"),
  create: (data: any) =>
    fetchAPI("/bookings", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStatus: (id: string, status: string) =>
    fetchAPI(`/bookings/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

// Reviews
export const reviews = {
  listByProvider: (providerId: string) => fetchAPI(`/providers/${providerId}/reviews`),
  getProviderReviews: (providerId: string) => fetchAPI(`/providers/${providerId}/reviews`),
  create: (data: any) =>
    fetchAPI("/reviews", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Favorites
export const favorites = {
  list: () => fetchAPI("/favorites"),
  create: (data: { providerId: string }) =>
    fetchAPI("/favorites", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  delete: (providerId: string) =>
    fetchAPI(`/favorites/${providerId}`, {
      method: "DELETE",
    }),
  check: (providerId: string) => fetchAPI(`/favorites/${providerId}/check`),
};

// Conversations
export const conversations = {
  list: () => fetchAPI("/conversations"),
  create: (data: { providerId: string }) =>
    fetchAPI("/conversations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getMessages: (id: string) => fetchAPI(`/conversations/${id}/messages`),
};

// Messages
export const messages = {
  create: (data: { conversationId: string; content: string }) =>
    fetchAPI("/messages", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Stripe
export const stripe = {
  getPublishableKey: () => fetchAPI("/stripe/publishable-key"),
  getProducts: () => fetchAPI("/stripe/products"),
  getProductsWithPrices: () => fetchAPI("/stripe/products-with-prices"),
  createCheckout: (data: { priceId: string; serviceId?: string; bookingId?: string }) =>
    fetchAPI("/stripe/checkout", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  createSubscriptionCheckout: (data: { priceId: string; trialDays?: number }) =>
    fetchAPI("/stripe/subscription-checkout", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getSubscription: () => fetchAPI("/stripe/subscription"),
  createPortalSession: () =>
    fetchAPI("/stripe/portal", {
      method: "POST",
    }),
};

// Categories - Connected to admin panel
export const categoriesApi = {
  list: () => fetchAPI("/categories"),
};

// Reports - Submit to admin panel
export const reportsApi = {
  create: (data: { type: string; subject: string; description: string; reportedId?: string; reportedProviderId?: string }) =>
    fetchAPI("/reports", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  list: () => fetchAPI("/reports"),
};
