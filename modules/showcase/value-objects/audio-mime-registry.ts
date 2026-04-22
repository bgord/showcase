import * as tools from "@bgord/tools";
import * as v from "valibot";

export const AudioMimeRegistry = new tools.MimeRegistry([
  // TODO
  new tools.MimeRegistryEntry(tools.Mime.fromString("audio/x-wav"), [v.parse(tools.Extension, "wav")]),
]);
