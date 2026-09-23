import { describe, expect, spyOn, test } from "bun:test";
import * as Showcase from "+showcase";
import { bootstrap } from "+infra/bootstrap";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = "/api/publications";

const publications = [
  { kind: Showcase.VO.ResourceKindEnum.audio, ...mocks.audioResource },
  { kind: Showcase.VO.ResourceKindEnum.video, ...mocks.videoResource },
  { kind: Showcase.VO.ResourceKindEnum.photo, ...mocks.photoResource },
] as const;

describe(`GET ${url}`, async () => {
  const di = await bootstrap();
  const server = createServer(di);

  test("happy path", async () => {
    using _ = spyOn(di.Adapters.Showcase.ListShowcaseQuery, "execute").mockResolvedValue(publications);
    const response = await server.request(url, { method: "GET", headers: mocks.revisionHeaders() }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(200);
    expect(json).toEqual(publications);
  });

  test("happy path - empty", async () => {
    using _ = spyOn(di.Adapters.Showcase.ListShowcaseQuery, "execute").mockResolvedValue([]);

    const response = await server.request(url, { method: "GET" }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(200);
    expect(json).toEqual([]);
  });
});
