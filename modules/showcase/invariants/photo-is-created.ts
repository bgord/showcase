import * as bg from "@bgord/bun";

class PhotoIsCreatedError extends Error {}

type PhotoIsCreatedConfigType = { photo: object | undefined };
type PhotoIsCreatedPassedConfigType = { photo: object };

class PhotoIsCreatedFactory extends bg.Invariant<PhotoIsCreatedConfigType, PhotoIsCreatedPassedConfigType> {
  passes(config: PhotoIsCreatedConfigType) {
    return config.photo !== undefined;
  }

  // Stryker disable next-line StringLiteral
  message = "photo.is.created";
  error = PhotoIsCreatedError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const PhotoIsCreated = new PhotoIsCreatedFactory();
