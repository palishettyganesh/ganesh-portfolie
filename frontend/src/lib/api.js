const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

async function request(path, options = {}, baseUrl = BASE_URL) {
  const token = localStorage.getItem("gp-token");
  const res = await fetch(`${baseUrl}${path}`, {
    credentials: "include",
    headers: {
      ...(options.body && !(options.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const responseText = isJson ? null : await res.text();
  const data = isJson ? await res.json() : responseText || null;

  if (!res.ok) {
    const error = new Error((typeof data === "string" ? data : data?.message) || "Request failed.");
    error.status = res.status;
    error.errors = data?.errors;
    throw error;
  }

  return { data, status: res.status };
}

export const api = {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) =>
    request(path, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (path, body) =>
    request(path, {
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  delete: (path) => request(path, { method: "DELETE" }),
  uploadStorage: (body) => {
    const hasV1Prefix = /\/api\/v1$/i.test(BASE_URL);
    const baseUrl = !hasV1Prefix ? BASE_URL.replace(/\/api$/i, "") : BASE_URL;
    const path = hasV1Prefix ? "/storage/upload" : "/api/v1/storage/upload";
    return request(path, { method: "POST", body }, baseUrl);
  },
};
