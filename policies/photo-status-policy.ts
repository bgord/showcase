import * as bg from "@bgord/node";
import * as VO from "../value-objects";

class InvalidPhotoStatus extends Error {
  constructor(config: PhotoStatusConfigType) {
    super();
    Object.setPrototypeOf(this, InvalidPhotoStatus.prototype);
    this.message = `Invalid Photo status: ${config.current}`;
  }
}
type PhotoStatusConfigType = {
  current: VO.PhotoStatusType;
  expected: VO.PhotoStatusEnum[];
};

class PhotoStatusFactory extends bg.Policy<PhotoStatusConfigType> {
  async fails(config: PhotoStatusConfigType) {
    return !config.expected.includes(config.current);
  }

  error = InvalidPhotoStatus;

  async perform(config: PhotoStatusConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }

  message = "photo.status.error";
}

export const PhotoStatus = new PhotoStatusFactory();
