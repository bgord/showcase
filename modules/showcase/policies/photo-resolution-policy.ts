import * as bg from "@bgord/node";

import * as Showcase from "../";

export class PhotoResolutionError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, PhotoResolutionError.prototype);
  }
}

type PhotoResolutionConfigType = { width: bg.Schema.WidthType };

class PhotoResolutionFactory extends bg.Policy<PhotoResolutionConfigType> {
  async fails(config: PhotoResolutionConfigType) {
    return config.width < Showcase.Services.PhotoFile.PHOTO_MINIMUM_WIDTH;
  }

  error = PhotoResolutionError;

  async perform(config: PhotoResolutionConfigType) {
    if (await this.fails(config)) {
      throw new this.error();
    }
  }

  message = "photo.resolution.error";
}

export const PhotoResolution = new PhotoResolutionFactory();
