import type { Schema } from "@bgord/node";

export class PhotoMimeTypes {
  static value = ["image/jpeg", "image/png"];

  static form() {
    return PhotoMimeTypes.value.join(", ");
  }
}

export const PHOTO_MAX_SIZE_IN_BYTES = 25_000_000; // 25 MB

export const PHOTO_SHOWCASE_WIDTH = 500 as Schema.WidthType;

export const PHOTO_UPLOAD_DIRECTORY = "static";
