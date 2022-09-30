import * as bg from "@bgord/node";

import * as Repos from "../repositories";
import * as VO from "../value-objects";

class ShouldSpotlightError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, ShouldSpotlightError.prototype);
  }
}
type ShouldSpotlightConfigType = { spotlight: VO.PhotoSpotlightType };

class PhotoStatusFactory extends bg.Policy<ShouldSpotlightConfigType> {
  async fails(config: ShouldSpotlightConfigType) {
    if (config.spotlight === true) return true;

    const spotlightCount = await Repos.PhotoRepository.getSpotlightCount();

    return spotlightCount > VO.PHOTO_SPOTLIGHT_MAX_COUNT;
  }

  error = ShouldSpotlightError;

  async perform(config: ShouldSpotlightConfigType) {
    if (await this.fails(config)) {
      throw new this.error();
    }
  }
}

export const ShouldSpotlight = new PhotoStatusFactory();
