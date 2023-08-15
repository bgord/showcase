import * as bg from "@bgord/node";

export const PhotoName =
  bg.Schema.UploadedFile.shape.originalFilename.brand<"photo-name">();
