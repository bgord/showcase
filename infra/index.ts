import * as bg from "@bgord/node";

import { db } from "../db";
import { Env } from "../env";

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
    label: "image-magick",
    binary: "convert",
    strategy: bg.PrerequisiteStrategyEnum.exists,
  }),
];

export const healthcheck = [
  new bg.Prerequisite({
    label: "self",
    strategy: bg.PrerequisiteStrategyEnum.self,
  }),
  ...prerequisites,
];
