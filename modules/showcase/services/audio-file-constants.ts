export const AUDIO_MAX_SIZE_IN_BYTES = 50_000_000; // 50 MB

export class AudioMimeTypes {
  static value = ["audio/x-wav"];

  static form() {
    return AudioMimeTypes.value.join(", ");
  }
}
