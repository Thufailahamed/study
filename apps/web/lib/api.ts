export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body) headers.set("Content-Type", "application/json");
  const response = await fetch(`/api/v1${path}`, { ...init, headers });
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const fallback = response.status === 429 ? "Too many requests. Wait a moment and try again." : "Something went wrong. Please try again.";
    throw new ApiError(payload?.error || payload?.message || fallback, response.status);
  }
  return response.json() as Promise<T>;
}

export function write(method: "POST" | "PUT" | "PATCH" | "DELETE", data?: unknown): RequestInit {
  return { method, body: data === undefined ? undefined : JSON.stringify(data) };
}
