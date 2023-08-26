import { Mime } from "@bgord/node/src/mime";

export const VIDEO_MAX_SIZE_IN_BYTES = 50_000_000; // 50 MB

export class VideoMimeTypes {
  static value = [Mime.mp4];

  static form() {
    return VideoMimeTypes.value.join(", ");
  }
}

export const VIDEO_FILE_UPLOAD_DIRECTORY = "static";
