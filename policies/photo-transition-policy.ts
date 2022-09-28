import * as bg from "@bgord/node";
import * as VO from "../value-objects";

class InvalidPhotoStatusTransition extends Error {
  constructor(config: PhotoStatusTransitionConfigType) {
    super();
    Object.setPrototypeOf(this, InvalidPhotoStatusTransition.prototype);
    this.message = `Invalid Photo status transition: from ${config.from} to ${config.to}`;
  }
}
type PhotoStatusTransitionConfigType = {
  from: VO.PhotoStatusType;
  to: VO.PhotoStatusType;
};

class PhotoStatusTransitionFactory extends bg.Policy<PhotoStatusTransitionConfigType> {
  async fails(config: PhotoStatusTransitionConfigType) {
    const status = VO.PhotoStatusEnum;

    const transitions: Record<VO.PhotoStatusType, VO.PhotoStatusType[]> = {
      [status.uploaded]: [status.prepared, status.deleted],
      [status.prepared]: [status.published, status.deleted],
      [status.published]: [status.unpublished, status.deleted],
      [status.unpublished]: [status.published, status.deleted],
      [status.deleted]: [],
    };

    return !transitions[config.from].includes(config.to);
  }

  error = InvalidPhotoStatusTransition;

  async perform(config: PhotoStatusTransitionConfigType) {
    if (await this.fails(config)) {
      throw new this.error(config);
    }
  }
}

export const PhotoStatusTransition = new PhotoStatusTransitionFactory();
