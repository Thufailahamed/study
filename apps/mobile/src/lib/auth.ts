import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

import { API_BASE } from "./config";

/** Same Better Auth instance as the web app, reached through the Worker's /api/v1/auth routes. */
export const authClient = createAuthClient({
  baseURL: `${API_BASE}/auth`,
  plugins: [expoClient({ scheme: "luma", storagePrefix: "luma", storage: SecureStore })],
});

export async function authHeaders(): Promise<Record<string, string>> {
  // Secure storage is missing on some targets (web); public endpoints still work without a session.
  const cookie = await Promise.resolve().then(() => authClient.getCookie()).catch(() => "");
  return cookie ? { Cookie: cookie } : {};
}
