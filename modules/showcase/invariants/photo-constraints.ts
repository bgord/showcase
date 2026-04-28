import * as bg from "@bgord/bun";
import * as VO from "+showcase/value-objects";

class PhotoConstraintsError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, PhotoConstraintsError.prototype);
  }
}

type PhotoConstraintsConfigType = bg.ImageInfoType;

class PhotoConstraintsFactory extends bg.Invariant<PhotoConstraintsConfigType> {
  passes(config: PhotoConstraintsConfigType) {
    if (config.height > VO.PhotoMaxSide) return false;
    if (config.width > VO.PhotoMaxSide) return false;
    if (config.size.isGreaterThan(VO.PhotoMaxSize)) return false;
    return VO.PhotoMimeRegistry.hasMime(config.mime);
  }

  // Stryker disable next-line StringLiteral
  message = "photo.constraints";
  error = PhotoConstraintsError;
  kind = bg.InvariantFailureKind.precondition;
}

export const PhotoConstraints = new PhotoConstraintsFactory();
