import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { bootstrap } from "+infra/bootstrap";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import { createServer } from "../server";
import * as mocks from "./mocks";
import * as testcases from "./testcases";

const url = "/api/showcase/photo/upload";

const form = new FormData();
form.append("file", mocks.png);
form.append("title", mocks.photoTitle);
form.append("location", mocks.photoLocation);
form.append("date", mocks.photoDate);

const temporary = tools.Filename.fromString(`${mocks.temporaryFileId}.png`);
const original = temporary.withExtension(v.parse(tools.Extension, "webp"));
const thumbnail = original.withPrefix("thumbnail-");

const inspection = {
  width: v.parse(tools.ImageWidth, 4000),
  height: v.parse(tools.ImageHeight, 4000),
  mime: tools.Mimes.png.mime,
  size: tools.Size.fromKb(100),
};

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
    form.append("file", mocks.fileWithoutExtension);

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
    form.append("file", mocks.png);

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
    form.append("file", mocks.png);
    form.append("title", "a".repeat(129));

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "title.too.long");
  });

  test("validation - location - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.png);
    form.append("title", mocks.photoTitle);

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "location.type");
  });

  test("validation - location - invalid", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.png);
    form.append("title", mocks.photoTitle);
    form.append("location", "a".repeat(65));

    const response = await server.request(
      url,
      { method: "POST", headers: mocks.revisionHeaders(), body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "location.too.long");
  });

  test("validation - date - missing", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);

    const form = new FormData();
    form.append("file", mocks.png);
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
    form.append("file", mocks.png);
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

  test("PhotoConstraints - maxSide - width", async () => {
    const width = v.parse(tools.ImageWidth, 4100);
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue({ ...inspection, width });

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "photo.constraints");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
  });

  test("PhotoConstraints - maxSide - height", async () => {
    const height = v.parse(tools.ImageHeight, 4100);
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue({ ...inspection, height });

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "photo.constraints");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
  });

  test("PhotoConstraints - size", async () => {
    const size = tools.Size.fromMB(100);
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue({ ...inspection, size });

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "photo.constraints");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
  });

  test("PhotoConstraints - mime", async () => {
    const mime = tools.Mimes.text.mime;
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using temporaryFileCleanup = spyOn(di.Adapters.System.TemporaryFile, "cleanup");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue({ ...inspection, mime });

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 400, "photo.constraints");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(temporary);
  });

  test("ResourceIsNotDuplicated", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    const ids = new bg.IdProviderDeterministicAdapter([mocks.temporaryFileId]);
    using spies = new DisposableStack();
    spies.use(spyOn(di.Adapters.System.IdProvider, "generate")).mockReturnValue(ids.generate());
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue(inspection);
    spies.use(spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute")).mockResolvedValue(true);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    await testcases.assertErrorResponse(response, 403, "resource.is.not.duplicated");
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
  });

  test("happy path", async () => {
    const width = v.parse(tools.ImageWidth, 3999);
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
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue({ ...inspection, width });
    spies.use(spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute")).mockResolvedValue(false);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.png);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(original);
    expect(temporaryFileCleanup).toHaveBeenCalledWith(thumbnail);
    expect(remoteFileStoragePutFromPath).toHaveBeenCalledWith({
      key: mocks.photoObjectKey,
      path: expect.anything(),
    });
    expect(remoteFileStoragePutFromPath).toHaveBeenCalledWith({
      key: mocks.photoThumbnailObjectKey,
      path: expect.anything(),
    });
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericResourceCreatedPhotoEvent]);
    expect(eventStoreSave).toHaveBeenCalledWith([mocks.GenericPhotoUploadedEvent]);
  });

  test("happy path - filename with spaces", async () => {
    using _ = spyOn(di.Tools.Auth.config.api, "getSession").mockResolvedValue(mocks.auth);
    using temporaryFileWrite = spyOn(di.Adapters.System.TemporaryFile, "write");
    using spies = new DisposableStack();
    spies
      .use(spyOn(di.Adapters.System.IdProvider, "generate"))
      .mockReturnValueOnce(mocks.temporaryFileId)
      .mockReturnValueOnce(mocks.resourceId);
    spies.use(spyOn(di.Adapters.System.ImageInfo, "inspect")).mockResolvedValue(inspection);
    spies.use(spyOn(di.Adapters.Showcase.ResourceExistsQuery, "execute")).mockResolvedValue(false);
    const form = new FormData();
    form.append("file", mocks.pngWithSpaces);
    form.append("title", mocks.photoTitle);
    form.append("location", mocks.photoLocation);
    form.append("date", mocks.photoDate);

    const response = await server.request(
      url,
      { method: "POST", headers: { ...mocks.correlationIdAndRevisionHeaders() }, body: form },
      mocks.ip,
    );

    expect(response.status).toEqual(200);
    expect(temporaryFileWrite).toHaveBeenCalledWith(temporary, mocks.pngWithSpaces);
  });
});
