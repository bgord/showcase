import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = "/api/showcase/video/upload";

const mp4 = new File(["video"], "video.mp4");

const form = new FormData();
form.append("file", mp4);
form.append("title", mocks.videoTitle);
form.append("date", mocks.videoDate);

const temporary = tools.Filename.fromString(`${mocks.temporaryFileId}.mp4`);

describe(`POST ${url}`, async () => {
  const di = await bootstrap();
  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);
  const server = createServer(di);

  test("validation - AccessDeniedAuthShieldError", async () => {
    const response = await server.request(url, { method: "POST" }, mocks.ip);
    const json = await response.json();

    expect(response.status).toEqual(403);
    expect(json).toEqual({ message: bg.ShieldAuthStrategyError.Rejected, _known: true });
  });

  test("validation - empty payload", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    const response = await server.request(url, { method: "POST" }, mocks.ip);

    expect(response.status).toEqual(500);
  });

  test("validation - title - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mp4);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "title.type", _known: true });
  });

  test("validation - title - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mp4);
    form.append("title", "a".repeat(129));

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "title.too.long", _known: true });
  });

  test("validation - date - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mp4);
    form.append("title", mocks.photoTitle);
    form.append("location", mocks.photoLocation);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "day.iso.id.type", _known: true });
  });

  test("validation - date - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mp4);
    form.append("title", mocks.photoTitle);
    form.append("location", mocks.photoLocation);
    form.append("date", "abc");

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );
    const json = await response.json();

    expect(response.status).toEqual(400);
    expect(json).toEqual({ message: "day.iso.id.bad.chars", _known: true });
  });

  test("ResourceIsNotDuplicated", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.Publishing.ResourceExistsQuery, "execute")).mockResolvedValue(true);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertInvariantError(response, 403, "resource.is.not.duplicated");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mp4);
  });

  test("happy path", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.System.IdProvider, "generate"))
      .mockReturnValueOnce(mocks.temporaryFileId)
      .mockReturnValueOnce(mocks.resourceId);
    spies.use(spyOn(di.Adapters.Publishing.ResourceExistsQuery, "execute")).mockResolvedValue(false);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mp4);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourceCreatedVideoEvent]);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericVideoUploadedEvent]);
  });
});
