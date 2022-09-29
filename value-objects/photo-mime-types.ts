export class PhotoMimeTypes {
  static value = ["image/jpeg"];

  static form() {
    return PhotoMimeTypes.value.join(", ");
  }
}
