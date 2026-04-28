import { describe, expect, spyOn, test } from "bun:test";
import { bootstrap } from "+infra/bootstrap";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = "/api/publications";

describe(`GET ${url}`, async () => {
  const di = await bootstrap();
  const server = createServer(di);

  test("happy path", async () => {
    using _ = spyOn(di.Adapters.Showcase.ListShowcaseQuery, "execute").mockResolvedValue([
      mocks.audioResource,
      mocks.videoResource,
      mocks.photoResource,
    ]);
    const response = await server.request(url, { method: "GET", headers: mocks.revisionHeaders() }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(200);
    expect(json).toEqual([mocks.audioResource, mocks.videoResource, mocks.photoResource]);
  });

  test("happy path - empty", async () => {
    using _ = spyOn(di.Adapters.Showcase.ListShowcaseQuery, "execute").mockResolvedValue([]);

    const response = await server.request(url, { method: "GET" }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(200);
    expect(json).toEqual([]);
  });
});
