import * as bg from "@bgord/node";

import * as Aggregates from "../aggregates";
import * as Repos from "../repositories";
import * as VO from "../value-objects";

export class NewsletterSignupExpirerProcessor {
  static cron = bg.Jobs.SCHEDULES.EVERY_MINUTE;

  /**
   * @public
   */
  static label = "NewsletterSignupExpirerProcessor";

  /**
   * @public
   */
  static async process() {
    const signups = await Repos.NewsletterSignupRepository.list({
      status: VO.NewsletterSignupStatusEnum.unconfirmed,
    });

    for (const given of signups) {
      const signup = await Aggregates.NewsletterSignup.build(given.id);
      await signup.tryToExpire();
    }
  }
}
