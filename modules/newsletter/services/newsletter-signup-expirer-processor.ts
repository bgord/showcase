import * as bg from "@bgord/node";

import * as Aggregates from "../aggregates";
import * as Repos from "../repositories";
import * as VO from "../value-objects";

export class NewsletterSignupExpirerProcessor {
  static cron = bg.Jobs.Schedule.EVERY_MINUTE;

  static async process() {
    const signups = await Repos.NewsletterSignupRepository.list({
      status: VO.NewsletterSignupStatusEnum.unconfirmed,
    });

    for (const item of signups) {
      const signup = await new Aggregates.NewsletterSignup(item.id).build();
      await signup.expire();
    }
  }
}
