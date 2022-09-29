export class PhotoMimeTypes {
  static value = ["image/jpeg", "image/png"];

  static form() {
    return PhotoMimeTypes.value.join(", ");
  }
}
