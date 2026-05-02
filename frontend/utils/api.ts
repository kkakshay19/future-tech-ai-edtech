export const authFetch = async (url: string, options: any = {}) => {
  const token = localStorage.getItem("token");

  console.log("TOKEN:", token); // debug

  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // ✅ FIX
      ...(options.headers || {}),
    },
  });
};