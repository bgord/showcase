import * as bg from "@bgord/node";
import { z } from "zod";

const EnvironmentSchema = z.object({
  PORT: bg.Schema.Port,
  ADMIN_USERNAME: bg.Schema.AdminUsername,
  ADMIN_PASSWORD: bg.Schema.AdminPassword,
  COOKIE_SECRET: bg.Schema.CookieSecret,
  BASE_URL: bg.Schema.UrlWithoutTrailingSlash,
  BASIC_AUTH_USERNAME: bg.Schema.BasicAuthUsername,
  BASIC_AUTH_PASSWORD: bg.Schema.BasicAuthPassword,
  LOGS_LEVEL: bg.Schema.LogLevel,
  TZ: bg.Schema.TimezoneUTC,
  HCAPTCHA_SECRET_KEY: bg.Schema.HCaptchaSecretKey,
  HCAPTCHA_SITE_KEY: bg.Schema.HCaptchaSiteKey,
});
type EnvironmentSchemaType = z.infer<typeof EnvironmentSchema>;

export const Env = new bg.EnvironmentValidator<EnvironmentSchemaType>({
  type: process.env.NODE_ENV,
  schema: EnvironmentSchema,
}).load();
