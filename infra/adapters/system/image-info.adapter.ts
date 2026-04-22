import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = { FileInspection: bg.FileInspectionPort };

export async function createImageInfo(deps: Dependencies): Promise<bg.ImageInfoPort> {
  return await bg.ImageInfoSharpAdapter.build({ MimeRegistry: Showcase.VO.PhotoMimeRegistry, ...deps });
}
