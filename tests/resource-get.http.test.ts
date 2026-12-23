import { describe, expect, spyOn, test } from "bun:test";
import { bootstrap } from "+infra/bootstrap";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = `/api/ingest?key=${encodeURIComponent(mocks.photoObjectKey)}`;

describe("GET /api/ingest", async () => {
  const di = await bootstrap();
  const server = createServer(di);

  test("validation - missing key", async () => {
    const response = await server.request("/api/ingest", { method: "GET" }, mocks.ip);

    await testcases.assertErrorResponse(response, 400, "object.key.type");
  });

  test("validation - missing resource id", async () => {
    const response = await server.request(
      `/api/ingest?key=${encodeURIComponent("resource/photos/")}`,
      { method: "GET" },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "object.key.bad.chars");
  });

  test("ResourceAccessPolicy - regular - null", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(null);

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(404);
  });

  test("ResourceAccessPolicy - regular - draft", async () => {
    const spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.Showcase.GetResourceQuery, "execute")).mockResolvedValue(mocks.resourceDraft);
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head")).mockResolvedValue(mocks.head);
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream")).mockResolvedValue(mocks.stream());

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(404);
  });

  test("ResourceAccessPolicy - regular - scheduled", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceScheduled,
    );

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(404);
  });

  test("ResourceAccessPolicy - admin - null", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using __ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(null);

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(404);
  });

  test("no object", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );
    using remoteFileStorageGetStream = spyOn(di.Adapters.System.RemoteFileStorage, "getStream");
    using remoteFileStorageHead = spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue({
      exists: false,
    });

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(remoteFileStorageHead).toHaveBeenCalledTimes(1);
    expect(remoteFileStorageGetStream).not.toHaveBeenCalled();
    expect(response.status).toEqual(404);
  });

  test("304", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );
    using remoteFileStorageGetStream = spyOn(di.Adapters.System.RemoteFileStorage, "getStream");
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));

    const response = await server.request(
      url,
      { method: "GET", headers: { "If-None-Match": mocks.head.etag.get() } },
      mocks.ip,
    );

    expect(response.status).toEqual(304);
    expect(remoteFileStorageGetStream).not.toHaveBeenCalled();
  });

  test("stream unavailable", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(null));

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(404);
  });

  test("happy path - regular - published", async () => {
    using _ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(mocks.stream()));

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(200);
    expect(response.headers.get("Content-Type")).toEqual("image/webp");
    expect(response.headers.get("ETag")).toEqual(mocks.head.etag.get());
    expect(response.headers.get("Content-Length")).toEqual(mocks.head.size.toBytes().toString());
    expect(response.headers.get("Last-Modified")).toEqual(mocks.T0Date);
    expect(response.headers.get("Cache-Control")).toEqual("private, max-age=0, must-revalidate");
  });

  test("happy path - admin - draft", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using __ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(mocks.resourceDraft);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(mocks.stream()));

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(200);
  });

  test("happy path - admin - published", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using __ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourcePublished,
    );
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(mocks.stream()));

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(200);
  });

  test("happy path - admin - scheduled", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using __ = spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(
      mocks.resourceScheduled,
    );
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(mocks.stream()));

    const response = await server.request(url, { method: "GET" }, mocks.ip);

    expect(response.status).toEqual(200);
  });

  test("happy path - unrecognized if-none-match", async () => {
    using spies = new DisposableStack();
    spies.use(
      spyOn(di.Adapters.Showcase.GetResourceQuery, "execute").mockResolvedValue(mocks.resourcePublished),
    );
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "head").mockResolvedValue(mocks.head));
    spies.use(spyOn(di.Adapters.System.RemoteFileStorage, "getStream").mockResolvedValue(mocks.stream()));

    const response = await server.request(
      url,
      { method: "GET", headers: { "If-None-Match": 'W/"abc"' } },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(response.headers.get("ETag")).toEqual(mocks.head.etag.get());
  });
});
