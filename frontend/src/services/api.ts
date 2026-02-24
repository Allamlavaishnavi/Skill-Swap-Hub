 const API_URL = import.meta.env.VITE_API_URL;

// 🔐 Auth headers (for protected routes only)
const getAuthHeaders = () => {
  const token = localStorage.getItem("skillswap_token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// 📦 Handle API response safely
const handleResponse = async (res: Response) => {
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const api = {
  // ================= AUTH =================

  login: async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await handleResponse(res);

    // ✅ Return exactly what backend sends
    return data; // { user: {...}, token: "..." }
  },

  register: async (name: string, email: string, password: string) => {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await handleResponse(res);

    return data; // { user: {...}, token: "..." }
  },

  // ================= USERS =================

  getUsers: async () => {
    const res = await fetch(`${API_URL}/api/users`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  getUser: async (id: string) => {
    const res = await fetch(`${API_URL}/api/users/${id}`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  // ================= SWAPS =================

  getMySwaps: async () => {
    const res = await fetch(`${API_URL}/api/swaps/my`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  getReceivedSwaps: async () => {
    const res = await fetch(`${API_URL}/api/swaps/received`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  getSentSwaps: async () => {
    const res = await fetch(`${API_URL}/api/swaps/sent`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  createSwap: async (swapData: any) => {
    const res = await fetch(`${API_URL}/api/swaps`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(swapData),
    });

    return handleResponse(res);
  },

  acceptSwap: async (id: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}/accept`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  rejectSwap: async (id: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}/reject`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  cancelSwap: async (id: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}/cancel`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  completeSwap: async (id: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}/complete`, {
      method: "PUT",
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  rateSwap: async (id: string, rating: number, review: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}/rate`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ rating, review }),
    });

    return handleResponse(res);
  },

  // ================= DASHBOARD =================

  getDashboardStats: async () => {
    const res = await fetch(`${API_URL}/api/swaps/dashboard`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  // ================= REVIEWS =================

  getReviewsForUser: async (userId: string) => {
    const res = await fetch(`${API_URL}/api/reviews/${userId}`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },

  // ================= SINGLE SWAP =================

  getSwapById: async (id: string) => {
    const res = await fetch(`${API_URL}/api/swaps/${id}`, {
      headers: getAuthHeaders(),
    });

    return handleResponse(res);
  },
};