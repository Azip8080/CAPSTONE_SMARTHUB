
const BASE = (
  import.meta.env.VITE_API_URL ||
  "https://sdg-smarthub-api.onrender.com/api"
).replace(/\/+$/, "");

const TOKEN_KEY = "token";

async function analyticsRequest(endpoint, params = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.set(key, String(value));
    }
  });

  const query = queryParams.toString();
  const url = `${BASE}/analytics/${endpoint}${query ? `?${query}` : ""}`;

  const headers = {
    Accept: "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method: "GET",
    headers,
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok || json.success === false) {
    throw new Error(
      json.message || `Failed to fetch ${endpoint}.`
    );
  }

  return json.data;
}

export async function fetchDistribution(params = {}) {
  return analyticsRequest("distribution", params);
}

export async function fetchParticipation(params = {}) {
  return analyticsRequest("participation", params);
}

export async function fetchTrend(params = {}) {
  return analyticsRequest("trend", params);
}

export async function fetchDashboardSummary(params = {}) {
  return analyticsRequest("dashboard-summary", params);
}
