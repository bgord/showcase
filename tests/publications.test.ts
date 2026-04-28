import { describe, expect, spyOn, test } from "bun:test";
import * as Publishing from "+publishing";
import { bootstrap } from "+infra/bootstrap";
import { createServer } from "../server";
import * as mocks from "./mocks";

const url = "/api/publications";

const publications = [
  { kind: Publishing.VO.ResourceKindEnum.audio, ...mocks.audioResource },
  { kind: Publishing.VO.ResourceKindEnum.video, ...mocks.videoResource },
  { kind: Publishing.VO.ResourceKindEnum.photo, ...mocks.photoResource },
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
