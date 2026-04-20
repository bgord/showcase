import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";

type Dependencies = { FileInspection: bg.FileInspectionPort };

export async function createImageInfo(deps: Dependencies): Promise<bg.ImageInfoPort> {
  return await bg.ImageInfoSharpAdapter.build({
    // TODO
    MimeRegistry: new tools.MimeRegistry([tools.Mimes.png]),
    ...deps,
  });
}
