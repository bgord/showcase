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
  new bg.Prerequisite({
    label: "port",
    strategy: bg.PrerequisiteStrategyEnum.port,
    port: Env.PORT,
  }),

  new bg.Prerequisite({
    label: "timezone",
    strategy: bg.PrerequisiteStrategyEnum.timezoneUTC,
    timezone: Env.TZ,
  }),

  new bg.Prerequisite({
    label: "prisma-sqlite",
    strategy: bg.PrerequisiteStrategyEnum.prisma,
    client: db,
  }),

  new bg.Prerequisite({
    label: "static",
    strategy: bg.PrerequisiteStrategyEnum.path,
    path: "static",
    access: { write: true },
  }),

  new bg.Prerequisite({
    label: "node",
    strategy: bg.PrerequisiteStrategyEnum.node,
    version: bg.PackageVersion.fromStringWithV("v20.5.1"),
  }),

  new bg.Prerequisite({
    label: "RAM",
    strategy: bg.PrerequisiteStrategyEnum.RAM,
    minimum: new bg.Size({ unit: bg.SizeUnit.MB, value: 128 }),
  }),

  new bg.Prerequisite({
    label: "disk space",
    strategy: bg.PrerequisiteStrategyEnum.space,
    minimum: new bg.Size({ unit: bg.SizeUnit.MB, value: 512 }),
  }),

  new bg.Prerequisite({
    label: "translations",
    strategy: bg.PrerequisiteStrategyEnum.translations,
    supportedLanguages: SupportedLanguages,
  }),

  new bg.Prerequisite({
    label: "sitemap",
    strategy: bg.PrerequisiteStrategyEnum.path,
    path: bg.Sitemap.DEFAULT_PATH,
  }),

  new bg.Prerequisite({
    label: "migrations",
    strategy: bg.PrerequisiteStrategyEnum.migrations,
  }),

  new bg.Prerequisite({
    label: "jobs",
    strategy: bg.PrerequisiteStrategyEnum.jobs,
    jobs,
  }),

  new bg.Prerequisite({
    label: "memory-consumption",
    strategy: bg.PrerequisiteStrategyEnum.memory,
    maximum: new bg.Size({ value: 500, unit: bg.SizeUnit.MB }),
  }),
];

export const healthcheck = [
  new bg.Prerequisite({
    label: "self",
    strategy: bg.PrerequisiteStrategyEnum.self,
  }),
  new bg.Prerequisite({
    label: "outside-connectivity",
    strategy: bg.PrerequisiteStrategyEnum.outsideConnectivity,
  }),
  new bg.Prerequisite({
    label: "ssl-certificate-expiry",
    strategy: bg.PrerequisiteStrategyEnum.sslCertificateExpiry,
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
