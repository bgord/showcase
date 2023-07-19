import * as bg from "@bgord/node";
import { EXIF } from "./exif";

import * as infra from "../../../infra";

export class OpenGraphImage {
  static async generate(path: bg.Schema.PathType) {
    const exif = await EXIF.read(path);

    return new bg.OpenGraph.image.compound({
      url: new bg.OpenGraph.image.url(
        bg.Schema.Path.parse(`${infra.Env.BASE_URL}/${exif.name}`)
      ),
      type: new bg.OpenGraph.image.type(exif.mimeType),
      width: new bg.OpenGraph.image.width(exif.width),
      height: new bg.OpenGraph.image.height(exif.height),
    });
  }
}
