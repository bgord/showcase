import { describe, expect, test } from "bun:test";
import { bootstrap } from "+infra/bootstrap";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = "/api/auth/sign-up/email";

describe(`POST ${url}`, async () => {
  const di = await bootstrap();
  const server = createServer(di);

  test("disabled", async () => {
    const response = await server.request(
      url,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) },
      mocks.ip,
    );

    expect(response.status).toEqual(404);
  });
});
