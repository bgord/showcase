import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";

type Dependencies = { FileInspection: bg.FileInspectionPort };

export function createHashFile(deps: Dependencies) {
  return new bg.HashFileSha256Adapter({
    HashBytes: new bg.HashBytesSha256Strategy(),
    MimeRegistry: new tools.MimeRegistry([
      ...Showcase.VO.PhotoMimeRegistry.entries,
      ...Showcase.VO.AudioMimeRegistry.entries,
      ...Showcase.VO.VideoMimeRegistry.entries,
    ]),
    FileReaderRaw: new bg.FileReaderRawAdapter(),
    ...deps,
  });
}
