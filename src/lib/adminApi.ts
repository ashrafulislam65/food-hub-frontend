const API = process.env.NEXT_PUBLIC_API_URL;

export async function adminFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      ...(typeof options.body === "string" && { "Content-Type": "application/json" }),
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  if (res.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  }
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || "Kichu ekta vul hoyeche");
  }
  return res;
}