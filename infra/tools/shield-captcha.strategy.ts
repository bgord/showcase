import * as bg from "@bgord/bun";
import type { EnvironmentResultType } from "+infra/env";

export function createShieldCaptcha(Env: EnvironmentResultType): bg.MiddlewareHonoPort {
  return {
    // [bg.NodeEnvironmentEnum.local]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.local]: new bg.ShieldHcaptchaLocalHonoStrategy(),
    [bg.NodeEnvironmentEnum.test]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.staging]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.production]: new bg.ShieldHcaptchaHonoStrategy({
      secretKey: Env.HCAPTCHA_SECRET_KEY,
      hostname: new URL(Env.BASE_URL).hostname,
    }),
  }[Env.type];
}
