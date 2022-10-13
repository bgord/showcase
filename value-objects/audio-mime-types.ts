export class AudioMimeTypes {
  static value = ["audio/x-wav"];

  static form() {
    return AudioMimeTypes.value.join(", ");
  }
}
