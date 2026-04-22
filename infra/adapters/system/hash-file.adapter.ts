import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

type Dependencies = { FileInspection: bg.FileInspectionPort };

export function createHashFile(deps: Dependencies) {
  return new bg.HashFileSha256Adapter({
    HashContent: new bg.HashContentSha256Strategy(),
    MimeRegistry: Showcase.VO.PhotoMimeRegistry,
    FileReaderText: new bg.FileReaderTextAdapter(),
    ...deps,
  });
}
