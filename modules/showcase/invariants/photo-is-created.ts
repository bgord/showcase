import * as bg from "@bgord/bun";
import * as Showcase from "+showcase";

class PhotoIsCreatedError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, PhotoIsCreatedError.prototype);
  }
}

type PhotoIsCreatedConfigType = { current: Showcase.VO.PhotoStatusEnum };

class PhotoIsCreatedFactory extends bg.Invariant<PhotoIsCreatedConfigType> {
  passes(config: PhotoIsCreatedConfigType) {
    return config.current === Showcase.VO.PhotoStatusEnum.created;
  }

  // Stryker disable next-line StringLiteral
  message = "photo.is.created";
  error = PhotoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const PhotoIsCreated = new PhotoIsCreatedFactory();
