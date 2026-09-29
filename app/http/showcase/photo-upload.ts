import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommandBus: bg.CommandBusPort<Showcase.Commands.PhotoUploadCommandType>;
  TemporaryFile: bg.TemporaryFilePort;
};

export const PhotoUpload =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
    const form = await context.request.form();

    const file = v.parse(v.instance(File), form.get("file"));

    const extension = v.parse(tools.Extension, file.name.match(/\.([^.]+)$/)?.[1]);
    const filename = tools.Filename.fromParts(deps.IdProvider.generate(), extension);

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
