import type { Schema } from "@bgord/node";
import { Mime } from "@bgord/node/src/mime";

export class PhotoMimeTypes {
  static value = [Mime.png];

  static form() {
    return PhotoMimeTypes.value.join(", ");
  }
}

export const PHOTO_MAX_SIZE_IN_BYTES = 25_000_000; // 25 MB

export const PHOTO_MINIMUM_WIDTH = 750 as Schema.WidthType;
export const SHOWCASE_PHOTO_WIDTH = 500 as Schema.WidthType;

export const PHOTO_UPLOAD_DIRECTORY = "static";
