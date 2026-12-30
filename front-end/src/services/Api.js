export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const apiRequest = async (endpoint, token, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (response.status === 204) return null;

  const data = await response.json();

  if (!response.ok) throw new Error(data.message || "Something went wrong");

  return data;
};
