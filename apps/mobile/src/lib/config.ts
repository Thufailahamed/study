import { Platform } from "react-native";

/**
 * The mobile app talks to the same Hono Worker and D1 database as the web app.
 * Set EXPO_PUBLIC_API_URL to the deployed API origin (for example https://api.example.lk).
 * In local development the iOS simulator reaches the Worker on 127.0.0.1:8787 and the
 * Android emulator reaches it through 10.0.2.2.
 */
const fallback = Platform.OS === "android" ? "http://10.0.2.2:8787" : "http://127.0.0.1:8787";
export const API_ORIGIN = (process.env.EXPO_PUBLIC_API_URL ?? fallback).replace(/\/+$/, "");
export const API_BASE = `${API_ORIGIN}/api/v1`;
export const APP_NAME = "Luma";
export const WEB_URL = (process.env.EXPO_PUBLIC_WEB_URL ?? "http://localhost:3000").replace(/\/+$/, "");
