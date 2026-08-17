import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.PhotoUploadCommandType>;
  TemporaryFile: bg.TemporaryFilePort;
};

export const PhotoUpload = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const context = new bg.RequestContextHonoAdapter(c);
  const form = await context.request.form();

  const file = v.parse(v.instance(File), form.get("file"));

  const filename = tools.Filename.fromString(file.name).withBasename(
    v.parse(tools.Basename, deps.IdProvider.generate()),
  );

  const id = v.parse(Showcase.VO.ResourceId, deps.IdProvider.generate());
  const title = v.parse(Showcase.VO.Title, form.get("title"));
  const location = v.parse(Showcase.VO.Location, form.get("location"));
  const date = v.parse(tools.DayIsoId, form.get("date"));

  const temporary = await deps.TemporaryFile.write(filename, file);

  const command = bg.command(
    Showcase.Commands.PhotoUploadCommand,
    { payload: { id, absoluteFilePath: temporary.get(), title, location, date } },
    deps,
  );

  await deps.CommandBus.emit(command);

  return new Response();
};
