import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Showcase from "+showcase";
import * as Publishing from "+publishing";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.PhotoUploadCommandType>;
  TemporaryFile: bg.TemporaryFilePort;
};

export const PhotoUpload = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const body = await c.req.raw.clone().formData();
  const file = body.get("file") as File;

  const filename = tools.Filename.fromString(file.name).withBasename(
    v.parse(tools.Basename, deps.IdProvider.generate()),
  );

  const id = v.parse(Publishing.VO.ResourceId, deps.IdProvider.generate());
  const title = v.parse(Showcase.VO.PhotoTitle, body.get("title"));
  const location = v.parse(Showcase.VO.PhotoLocation, body.get("location"));
  const date = v.parse(tools.DayIsoId, body.get("date"));

  const temporary = await deps.TemporaryFile.write(filename, file);

  const command = bg.command(
    Showcase.Commands.PhotoUploadCommand,
    { payload: { id, absoluteFilePath: temporary.get(), title, location, date } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
