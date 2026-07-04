// app/api/api.js

const BASE_URL = "http://127.0.0.1:5000";

function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
}

async function request(method, endpoint, body = null) {
  const headers = {
    "Content-Type": "application/json",
  };

  const token = getToken();
  if (token && token !== "undefined" && token !== "null") {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, options);

    const data = await res.json().catch(() => null);

    // 🔐 ONLY logout on 401
    if (res.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { __unauthorized: true };
    }

    // ❗ Validation / backend error
    if (!res.ok) {
      return {
        __error: true,
        status: res.status,
        data,
      };
    }

    return data;
  } catch (err) {
    console.error("API error:", err);
    return { __networkError: true };
  }
}

const api = {
  get: (endpoint) => request("GET", endpoint),
  post: (endpoint, body) => request("POST", endpoint, body),
  put: (endpoint, body) => request("PUT", endpoint, body),
  delete: (endpoint) => request("DELETE", endpoint),
};

export default api;
