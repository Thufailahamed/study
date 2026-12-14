import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { captcha, twoFactor } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { drizzle } from "drizzle-orm/d1";
import { authSchema } from "@study/database";

interface AuthEnv {
  DB: Parameters<typeof drizzle>[0];
  APP_ORIGIN: string;
  BETTER_AUTH_SECRET?: string;
  APP_ENV?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  MAIL_ENDPOINT?: string;
  MAIL_TOKEN?: string;
  TURNSTILE_SECRET?: string;
}

export function authFor(env: AuthEnv) {
  const local = env.APP_ENV === "local" && new URL(env.APP_ORIGIN).hostname === "localhost";
  if (!env.BETTER_AUTH_SECRET || env.BETTER_AUTH_SECRET.length < 32 ||
      (!local && (!env.MAIL_ENDPOINT || !env.MAIL_TOKEN || !env.TURNSTILE_SECRET || !env.APP_ORIGIN.startsWith("https://")))) {
    throw new Error("Authentication configuration is incomplete.");
  }
  async function sendLink(to: string, template: string, url: string) {
    if (!env.MAIL_ENDPOINT || !env.MAIL_TOKEN) throw new Error("Email delivery is unavailable.");
    const response = await fetch(env.MAIL_ENDPOINT, {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.MAIL_TOKEN}` },
      body: JSON.stringify({ to, template, url }),
    });
    if (!response.ok) throw new Error("Email delivery failed.");
  }
  return betterAuth({
    baseURL: env.APP_ORIGIN,
    basePath: "/api/v1/auth",
    // The Luma mobile app signs in from its own scheme; Expo Go uses exp:// in local development only.
    trustedOrigins: ["luma://", ...(local ? ["exp://"] : [])],
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(drizzle(env.DB, { schema: authSchema }), { provider: "sqlite", schema: authSchema }),
    emailAndPassword: {
      enabled: true, minPasswordLength: 10, requireEmailVerification: !local,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: ({ user, url }) => sendLink(user.email, "reset-password", url),
    },
    emailVerification: {
      sendOnSignUp: !local,
      sendVerificationEmail: ({ user, url }) => sendLink(user.email, "verify-email", url),
    },
    socialProviders: env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? {
      google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET },
    } : {},
    rateLimit: { enabled: true, storage: "database", window: 60, max: 60,
      customRules: { "/sign-in/email": { window: 60, max: 8 }, "/sign-up/email": { window: 60, max: local ? 20 : 5 } },
    },
    session: { expiresIn: 60 * 60 * 24 * 7 },
    advanced: { useSecureCookies: !local, ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    plugins: [expo(), twoFactor(), ...(env.TURNSTILE_SECRET ? [captcha({ provider: "cloudflare-turnstile", secretKey: env.TURNSTILE_SECRET })] : [])],
  });
}
