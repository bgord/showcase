export class MusicMimeTypes {
  static value = ["audio/x-wav"];

  static form() {
    return MusicMimeTypes.value.join(", ");
  }
}
