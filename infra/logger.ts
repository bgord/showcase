import * as bg from "@bgord/node";
import { Env } from "./env";

export const logger = new bg.Logger({
  app: "showcase",
  environment: Env.type,
  level: Env.LOGS_LEVEL,
});
