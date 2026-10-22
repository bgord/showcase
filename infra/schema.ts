// cSpell:ignore uidx

import type * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import { desc, relations, sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import type { UserIdType } from "+auth/value-objects";
import type { CampaignIdType } from "../modules/campaigns/value-objects/campaign-id";
import { CampaignTriggerName } from "../modules/campaigns/value-objects/campaign-trigger-name";
import type { NewsletterSignUpIdType } from "../modules/newsletter/value-objects/newsletter-sign-up-id";
import type { NewsletterSignUpRequestTokenType } from "../modules/newsletter/value-objects/newsletter-sign-up-request-token";
import type { NewsletterSignUpStatusEnum } from "../modules/newsletter/value-objects/newsletter-sign-up-status-enum";
import type { LocationType } from "../modules/showcase/value-objects/location";
import type { ResourceIdType } from "../modules/showcase/value-objects/resource-id";
import { ResourceKindEnum } from "../modules/showcase/value-objects/resource-kind-enum";
import { ResourceStatusEnum } from "../modules/showcase/value-objects/resource-status-enum";
import type { TitleType } from "../modules/showcase/value-objects/title";

const toEnumList = (value: Record<string, string>) => {
  const [first, ...rest] = Object.keys(value);

  if (first === undefined) throw new Error("Enum list cannot be empty");

  return { enum: [first, ...rest] satisfies [string, ...ReadonlyArray<string>] };
};

const id = text("id", { length: 36 })
  .primaryKey()
  .$defaultFn(() => crypto.randomUUID());

const identifier = <T extends string>() =>
  text("id", { length: 36 })
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID())
    .$type<T>();

const timestamp = (name: string) => integer(name, { mode: "number" }).$type<tools.TimestampValueType>();

export const events = sqliteTable(
  "events",
  {
    id: identifier<bg.UUIDType>(),
    correlationId: text("correlationId").notNull().$type<bg.CorrelationIdType>(),
    createdAt: integer("createdAt")
      .default(sql`now`)
      .notNull(),
    name: text("name").notNull(),
    stream: text("stream").notNull().$type<bg.EventStreamType>(),
    version: integer("version").notNull(),
    revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
    commit: text("commit").notNull().$type<bg.CommitShaValueType>(),
    payload: text("payload").notNull(),
  },
  (table) => [
    index("stream_idx").on(table.stream),
    // cspell:disable-next-line
    uniqueIndex("stream_revision_uidx").on(table.stream, table.revision),
  ],
);

export const newsletterSignUps = sqliteTable("newsletter_sign_ups", {
  id: identifier<NewsletterSignUpIdType>(),
  revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
  email: text("email").notNull().$type<tools.EmailType>(),
  status: text("status").notNull().$type<NewsletterSignUpStatusEnum>(),
  requestToken: text("request_token").notNull().$type<NewsletterSignUpRequestTokenType>(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const resources = sqliteTable(
  "resources",
  {
    id: identifier<ResourceIdType>(),
    revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
    kind: text("kind", toEnumList(ResourceKindEnum)).notNull().$type<ResourceKindEnum>(),
    status: text("status", toEnumList(ResourceStatusEnum)).notNull().$type<ResourceStatusEnum>(),
    createdAt: timestamp("created_at").notNull(),
    updatedAt: timestamp("updated_at").notNull(),
    scheduledFor: timestamp("scheduled_for"),
  },
  (table) => [index("resources_status_idx").on(table.status)],
);

export const photos = sqliteTable("photos", {
  id: identifier<ResourceIdType>(),
  revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
  original: text("original").notNull().$type<tools.ObjectKeyType>(),
  thumbnail: text("thumbnail").notNull().$type<tools.ObjectKeyType>(),
  title: text("title").notNull().$type<TitleType>(),
  location: text("location").notNull().$type<LocationType>(),
  date: text("date").notNull().$type<tools.DayIsoIdType>(),
});

export const audios = sqliteTable("audios", {
  id: identifier<ResourceIdType>(),
  revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
  key: text("key").notNull().$type<tools.ObjectKeyType>(),
  title: text("title").notNull().$type<TitleType>(),
  date: text("date").notNull().$type<tools.DayIsoIdType>(),
});

export const videos = sqliteTable("videos", {
  id: identifier<ResourceIdType>(),
  revision: integer("revision").notNull().default(0).$type<tools.RevisionValueType>(),
  key: text("key").notNull().$type<tools.ObjectKeyType>(),
  title: text("title").notNull().$type<TitleType>(),
  date: text("date").notNull().$type<tools.DayIsoIdType>(),
});

export const campaigns = sqliteTable(
  "campaigns",
  {
    id: identifier<CampaignIdType>(),
    triggerName: text("trigger_name", toEnumList(CampaignTriggerName)).notNull().$type<CampaignTriggerName>(),
    trigger: text("trigger").notNull(),
    recipients: integer("recipients", { mode: "number" }).notNull().$type<tools.IntegerNonNegativeType>(),
    createdAt: timestamp("created_at").notNull(),
  },
  (table) => [
    index("campaigns_created_at_idx").on(table.createdAt),
    index("campaigns_trigger_name_idx").on(table.triggerName),
  ],
);

export const history = sqliteTable(
  "history",
  {
    id: identifier<bg.History.VO.HistoryIdType>(),
    createdAt: timestamp("createdAt").notNull(),
    subject: text("subject").notNull().$type<bg.History.VO.HistorySubjectType>(),
    operation: text("operation").notNull().$type<bg.History.VO.HistoryOperationType>(),
    payload: text("payload").$type<bg.History.VO.HistoryPayloadParsedType>(),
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
    preference: text("preference").notNull().$type<"language">(),
    value: text("value").notNull(),
    updatedAt: timestamp("updatedAt").notNull(),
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
  id: text("id").primaryKey().$type<UserIdType>(),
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

export const sessions = sqliteTable(
  "sessions",
  {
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
  },
  (table) => [index("sessions_userId_idx").on(table.userId)],
);

export const accounts = sqliteTable(
  "accounts",
  {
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
  },
  (table) => [
    uniqueIndex("accounts_providerId_accountId_uidx").on(table.providerId, table.accountId),
    index("accounts_userId_idx").on(table.userId),
  ],
);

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
