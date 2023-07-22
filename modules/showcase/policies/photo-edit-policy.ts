import * as bg from "@bgord/node";
import * as VO from "../value-objects";

export class PhotoEditError extends Error {
  constructor(_config: PhotoEditConfigType) {
    super();
    Object.setPrototypeOf(this, PhotoEditError.prototype);
  }
}

type PhotoEditConfigType = {
  before: Pick<VO.PhotoType, "title" | "date" | "location">;
  after: Pick<VO.PhotoType, "title" | "date" | "location">;
};

class PhotoEditFactory extends bg.Policy<PhotoEditConfigType> {
  async fails(config: PhotoEditConfigType) {
    return (
      config.before.title === config.after.title &&
      config.before.date === config.after.date &&
      config.before.location === config.after.location
    );
  }

  error = PhotoEditError;

  async perform(config: PhotoEditConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "photo.edit.error";
}

export const PhotoEdit = new PhotoEditFactory();
