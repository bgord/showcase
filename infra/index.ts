export * from "./env";
export * from "./logger";
export * from "./db";
export * from "./event-store";
export * from "./html";
export * from "./jobs";
export * from "./supported-languages";
export * from "./mailer";
export * from "./timestamp-filters-enum";
export * from "./timestamp-filters";

import * as bg from "@bgord/node";
import { jobs } from "./jobs";

import { db } from "./db";
import { Env } from "./env";
import { SupportedLanguages } from "./supported-languages";

export const AuthShield = new bg.EnvUserAuthShield({
  ADMIN_USERNAME: Env.ADMIN_USERNAME,
  ADMIN_PASSWORD: Env.ADMIN_PASSWORD,
});

export const Session = new bg.Session({
  secret: Env.COOKIE_SECRET,
  store: bg.SessionFileStore.build({ ttl: bg.Time.Days(3).seconds }),
});

export const BasicAuthShield = new bg.BasicAuthShield({
  username: Env.BASIC_AUTH_USERNAME,
  password: Env.BASIC_AUTH_PASSWORD,
});

export const prerequisites = [
  new bg.PrerequisitePort({ label: "port", port: Env.PORT }),
  new bg.PrerequisiteTimezoneUTC({ label: "timezone", timezone: Env.TZ }),
  new bg.PrerequisitePrisma({ label: "prisma-sqlite", client: db }),
  new bg.PrerequisitePath({
    label: "static",
    path: "static",
    access: { write: true },
  }),
  new bg.PrerequisiteNode({
    label: "node",
    version: bg.PackageVersion.fromStringWithV("v20.5.1"),
  }),
  new bg.PrerequisiteRAM({
    label: "RAM",
    enabled: Env.type === bg.Schema.NodeEnvironmentEnum.production,
    minimum: new bg.Size({ unit: bg.SizeUnit.MB, value: 128 }),
  }),
  new bg.PrerequisiteSpace({
    label: "disk space",
    minimum: new bg.Size({ unit: bg.SizeUnit.MB, value: 512 }),
  }),
  new bg.PrerequisiteTranslations({
    label: "translations",
    supportedLanguages: SupportedLanguages,
  }),
  new bg.PrerequisitePath({ label: "sitemap", path: bg.Sitemap.DEFAULT_PATH }),
  new bg.PrerequisiteMigrations({ label: "migrations" }),
  new bg.PrerequisiteJobs({ label: "jobs", jobs }),
  new bg.PrerequisiteMemory({
    label: "memory-consumption",
    maximum: new bg.Size({ value: 500, unit: bg.SizeUnit.MB }),
  }),
];

export const healthcheck = [
  new bg.PrerequisiteSelf({ label: "self" }),
  new bg.PrerequisiteOutsideConnectivity({ label: "outside-connectivity" }),
  new bg.PrerequisiteSSLCertificateExpiry({
    label: "ssl-certificate-expiry",
    host: "showcase.bgord.me",
    validDaysMinimum: 7,
  }),
  ...prerequisites.filter(
    (prerequisite) => prerequisite.config.label !== "port"
  ),
];

export const hCaptchaShield = new bg.HCaptchaShield({
  mode:
    Env.type === bg.Schema.NodeEnvironmentEnum.local ? "local" : "production",
  secretKey: Env.HCAPTCHA_SECRET_KEY,
});
