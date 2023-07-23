export * from "./env";
export * from "./logger";
export * from "./db";
export * from "./event-store";
export * from "./html";

import * as bg from "@bgord/node";

import { db } from "./db";
import { Env } from "./env";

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
    label: "image-magick - convert",
    binary: "convert",
    strategy: bg.PrerequisiteStrategyEnum.binary,
  }),

  new bg.Prerequisite({
    label: "image-magick - mogrify",
    binary: "mogrify",
    strategy: bg.PrerequisiteStrategyEnum.binary,
  }),

  new bg.Prerequisite({
    label: "static directory",
    strategy: bg.PrerequisiteStrategyEnum.path,
    path: "static",
    access: { write: true },
  }),

  new bg.Prerequisite({
    label: "node",
    strategy: bg.PrerequisiteStrategyEnum.node,
    version: bg.PackageVersion.fromStringWithV("v14.0.0"),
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
];

export const healthcheck = [
  new bg.Prerequisite({
    label: "self",
    strategy: bg.PrerequisiteStrategyEnum.self,
  }),
  ...prerequisites,
];
