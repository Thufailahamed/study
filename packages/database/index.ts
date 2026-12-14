import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const date = (name: string) => integer(name, { mode: "timestamp_ms" });
const bool = (name: string) => integer(name, { mode: "boolean" });
const id = () => text("id").primaryKey();
const timestamps = () => ({ createdAt: date("created_at").notNull(), updatedAt: date("updated_at").notNull() });

export const user = sqliteTable("user", {
  id: id(), name: text("name").notNull(), email: text("email").notNull().unique(),
  emailVerified: bool("email_verified").notNull().default(false), image: text("image"),
  twoFactorEnabled: bool("two_factor_enabled").notNull().default(false), ...timestamps(),
});
const userId = () => text("user_id").notNull().references(() => user.id, { onDelete: "cascade" });
export const session = sqliteTable("session", {
  id: id(), expiresAt: date("expires_at").notNull(), token: text("token").notNull().unique(),
  ipAddress: text("ip_address"), userAgent: text("user_agent"), userId: userId(), ...timestamps(),
});
export const account = sqliteTable("account", {
  id: id(), accountId: text("account_id").notNull(), providerId: text("provider_id").notNull(),
  accessToken: text("access_token"), refreshToken: text("refresh_token"), idToken: text("id_token"),
  accessTokenExpiresAt: date("access_token_expires_at"), refreshTokenExpiresAt: date("refresh_token_expires_at"),
  scope: text("scope"), password: text("password"), userId: userId(), ...timestamps(),
});
export const verification = sqliteTable("verification", {
  id: id(), identifier: text("identifier").notNull(), value: text("value").notNull(),
  expiresAt: date("expires_at").notNull(), ...timestamps(),
});
export const rateLimit = sqliteTable("rate_limit", {
  id: id(), key: text("key").notNull().unique(), count: integer("count").notNull(), lastRequest: integer("last_request").notNull(),
});
export const twoFactor = sqliteTable("two_factor", {
  id: id(), secret: text("secret").notNull(), backupCodes: text("backup_codes").notNull(), userId: userId(),
  verified: bool("verified").notNull().default(false),
  failedVerificationCount: integer("failed_verification_count").notNull().default(0), lockedUntil: date("locked_until"),
});
export const authSchema = { user, session, account, verification, rateLimit, twoFactor };
