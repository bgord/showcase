import * as bg from "@bgord/bun";
import type { EnvironmentResultType } from "+infra/env";

type Dependencies = { Logger: bg.LoggerPort; Clock: bg.ClockPort };

export function createShieldCaptcha(Env: EnvironmentResultType, deps: Dependencies): bg.MiddlewareHonoPort {
  const HCaptchaVerifier = new bg.HCaptchaVerifierWithLoggerAdapter({
    ...deps,
    inner: new bg.HCaptchaVerifierAdapter(),
  });

  return {
    // [bg.NodeEnvironmentEnum.local]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.local]: new bg.ShieldHcaptchaLocalHonoStrategy({ HCaptchaVerifier }),
    [bg.NodeEnvironmentEnum.test]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.staging]: new bg.MiddlewareHonoNoopAdapter(),
    [bg.NodeEnvironmentEnum.production]: new bg.ShieldHcaptchaHonoStrategy(
      {
        secretKey: Env.HCAPTCHA_SECRET_KEY,
        hostname: new URL(Env.BASE_URL).hostname,
      },
      { HCaptchaVerifier },
    ),
  }[Env.type];
}
