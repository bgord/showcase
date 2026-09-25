import type * as bg from "@bgord/bun";
import { createRequestHandler, defaultRenderHandler } from "@tanstack/react-router/ssr/server";
import { createRouter } from "./router";

type Config = { hcaptchaSitekey: bg.HCaptchaSiteKeyType; NEWSLETTER_SIGN_UP_ENABLED: boolean };

export function createHandler(config: Config) {
  return async function handler(
    request: Request,
    nonce: bg.NonceValueType,
    assetVersion: string,
  ): Promise<Response> {
    return createRequestHandler({
      request,
      createRouter: () => createRouter({ request, nonce, config, assetVersion }),
    })(defaultRenderHandler);
  };
}
