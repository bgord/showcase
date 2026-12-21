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

const form = new FormData();
form.append("file", mocks.mp4);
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

    await testcases.assertAuthResponse(response);
  });

  test("validation - file - extension", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.mp4WithoutExtension);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "extension.type");
  });

  test("validation - title - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.mp4);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "title.type");
  });

  test("validation - title - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.mp4);
    form.append("title", "a".repeat(129));

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "title.too.long");
  });

  test("validation - date - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.mp4);
    form.append("title", mocks.photoTitle);
    form.append("location", mocks.photoLocation);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "day.iso.id.type");
  });

  test("validation - date - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.mp4);
    form.append("title", mocks.photoTitle);
    form.append("location", mocks.photoLocation);
    form.append("date", "abc");

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "day.iso.id.bad.chars");
  });

  test("ResourceIsNotDuplicated", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute")).mockResolvedValue(true);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "resource.is.not.duplicated");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.mp4);
  });

  test("happy path", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    using remoteFileStoragePutFromPath = spyOn(di.Adapters.System.RemoteFileStorage, "putFromPath");
    using eventStoreSave = spyOn(di.Tools.EventStore, "save");
    using spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.System.IdProvider, "generate"))
      .mockReturnValueOnce(mocks.temporaryFileId)
      .mockReturnValueOnce(mocks.resourceId);
    spies.use(spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute")).mockResolvedValue(false);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.mp4);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
    expect(remoteFileStoragePutFromPath).toHaveBeenCalledWith({
      key: mocks.videoObjectKey,
      path: expect.anything(),
    });
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourceCreatedVideoEvent]);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericVideoUploadedEvent]);
  });
});
