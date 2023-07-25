export const AUDIO_MAX_SIZE_IN_BYTES = 50_000_000; // 50 MB

export class AudioMimeTypes {
  static value = ["audio/x-wav", "audio/wav"];

  static form() {
    return AudioMimeTypes.value.join(", ");
  }
}

export const AUDIO_FILE_UPLOAD_DIRECTORY = "static";
