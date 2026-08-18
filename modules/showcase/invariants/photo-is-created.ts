import * as bg from "@bgord/bun";
import { PhotoStatusEnum } from "../value-objects/photo-status-enum";

class PhotoIsCreatedError extends Error {}

type PhotoIsCreatedConfigType = { current: PhotoStatusEnum };

class PhotoIsCreatedFactory extends bg.Invariant<PhotoIsCreatedConfigType> {
  passes(config: PhotoIsCreatedConfigType) {
    return config.current === PhotoStatusEnum.created;
  }

  // Stryker disable next-line StringLiteral
  message = "photo.is.created";
  error = PhotoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const PhotoIsCreated = new PhotoIsCreatedFactory();
