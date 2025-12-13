const API_URL = (import.meta as any).env.VITE_API_URL || "http://127.0.0.1:4000";

export function getToken() {
  return localStorage.getItem("token");
}

export async function api<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  // Force explicit object type so we can assign Authorization safely
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API Error ${response.status}`);
  }

  return response.json() as Promise<T>;
}
