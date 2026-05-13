import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = { FileInspection: bg.FileInspectionPort };

export function createImageInfo(deps: Dependencies): bg.ImageInfoPort {
  return new bg.ImageInfoAdapter({ MimeRegistry: Showcase.VO.PhotoMimeRegistry, ...deps });
}
