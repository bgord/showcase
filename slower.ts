import * as bg from "@bgord/node";
import express from "express";

type SlowerConfigType = { delayMs?: number };

export class Slower {
  static build(config: SlowerConfigType) {
    async function verify(
      _request: express.Request,
      _response: express.Response,
      next: express.NextFunction
    ) {
      const delay = config.delayMs ?? 500;
      await bg.sleep(delay);

      next();
    }

    return bg.Middleware(verify);
  }
}
