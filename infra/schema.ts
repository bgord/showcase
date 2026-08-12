// cSpell:ignore uidx

import type * as bg from "@bgord/bun";
import { desc, relations, sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { CampaignTriggerName } from "../modules/campaigns/value-objects/campaign-trigger-name";
import { ResourceKindEnum } from "../modules/showcase/value-objects/resource-kind-enum";
import { ResourceStatusEnum } from "../modules/showcase/value-objects/resource-status-enum";
import { SupportedLanguages } from "../modules/supported-languages";

const toEnumList = (value: Record<string, string>) => ({
  enum: Object.keys(value) as [string, ...ReadonlyArray<string>],
});

const id = text("id", { length: 36 })
  .primaryKey()
  .$defaultFn(() => crypto.randomUUID());

export const events = sqliteTable(
  "events",
  {
    id,
    correlationId: text("correlationId").notNull().$type<bg.CorrelationIdType>(),
    createdAt: integer("createdAt").default(sql`now`).notNull(),
    name: text("name").notNull(),
    stream: text("stream").notNull(),
    version: integer("version").notNull(),
    revision: integer("revision").notNull().default(0),
    payload: text("payload").notNull(),
  },
  (table) => [
    index("stream_idx").on(table.stream),
    // cspell:disable-next-line
    uniqueIndex("stream_revision_uidx").on(table.stream, table.revision),
  ],
);

export const newsletterSignUps = sqliteTable("newsletter_sign_ups", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull().default(0),
  email: text("email").notNull(),
  status: text("status").notNull(),
  requestToken: text("request_token").notNull(),
  createdAt: integer("created_at", { mode: "number" }).notNull(),
  updatedAt: integer("updated_at", { mode: "number" }).notNull(),
});

export const resources = sqliteTable(
  "resources",
  {
    id: text("id").primaryKey(),
    revision: integer("revision").notNull().default(0),
    kind: text("kind", toEnumList(ResourceKindEnum)).notNull(),
    status: text("status", toEnumList(ResourceStatusEnum)).notNull(),
    createdAt: integer("created_at", { mode: "number" }).notNull(),
    updatedAt: integer("updated_at", { mode: "number" }).notNull(),
    scheduledFor: integer("scheduled_for", { mode: "number" }),
  },
  (table) => [index("resources_status_idx").on(table.status)],
);

export const photos = sqliteTable("photos", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull().default(0),
  original: text("original").notNull(),
  thumbnail: text("thumbnail").notNull(),
  title: text("title").notNull(),
  location: text("location").notNull(),
  date: text("date").notNull(),
});

export const audios = sqliteTable("audios", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull().default(0),
  key: text("key").notNull(),
  title: text("title").notNull(),
  date: text("date").notNull(),
});

export const videos = sqliteTable("videos", {
  id: text("id").primaryKey(),
  revision: integer("revision").notNull().default(0),
  key: text("key").notNull(),
  title: text("title").notNull(),
  date: text("date").notNull(),
});

export const campaigns = sqliteTable(
  "campaigns",
  {
    id: text("id").primaryKey(),
    triggerName: text("trigger_name", toEnumList(CampaignTriggerName)).notNull(),
    trigger: text("trigger").notNull(),
    recipients: integer("recipients", { mode: "number" }).notNull(),
    createdAt: integer("created_at", { mode: "number" }).notNull(),
  },
  (table) => [
    index("campaigns_created_at_idx").on(table.createdAt),
    index("campaigns_trigger_name_idx").on(table.triggerName),
  ],
);

export const history = sqliteTable(
  "history",
  {
    id,
    createdAt: integer("createdAt", { mode: "number" }).notNull(),
    subject: text("subject").notNull(),
    operation: text("operation").notNull(),
    payload: text("payload"),
  },
  (table) => [
    index("history_subject_createdAt").on(table.subject, desc(table.createdAt)),
    index("history_operation_createdAt").on(table.operation, desc(table.createdAt)),
    index("history_createdAt").on(desc(table.createdAt)),
  ],
);

export const userPreferences = sqliteTable(
  "user_preferences",
  {
    id,
    userId: text("userId", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    preference: text("preference", SupportedLanguages).notNull(),
    value: text("value").notNull(),
    updatedAt: integer("updatedAt", { mode: "number" }).notNull(),
  },
  (table) => [
    uniqueIndex("user_preferences_userId_preference_uidx").on(table.userId, table.preference),
    index("user_preferences_userId_idx").on(table.userId),
    index("user_preferences_preference_idx").on(table.preference),
  ],
);

export const userPreferencesRelations = relations(userPreferences, ({ one }) => ({
  user: one(users, { fields: [userPreferences.userId], references: [users.id] }),
}));

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .$defaultFn(() => !1)
    .notNull(),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp" })
    // biome-ignore lint: lint/style/noRestrictedGlobals
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    // biome-ignore lint: lint/style/noRestrictedGlobals
    .$defaultFn(() => new Date())
    .notNull(),
});

export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});

export const accounts = sqliteTable("accounts", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", { mode: "timestamp" }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", { mode: "timestamp" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const verifications = sqliteTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
