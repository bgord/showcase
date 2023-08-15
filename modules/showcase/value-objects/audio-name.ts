import * as bg from "@bgord/node";

export const AudioName =
  bg.Schema.UploadedFile.shape.originalFilename.brand<"audio-name">();
