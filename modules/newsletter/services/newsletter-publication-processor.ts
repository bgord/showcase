import * as bg from "@bgord/node";

import * as Repos from "../repositories";
import * as VO from "../value-objects";
import { NewsletterPublicationMessage } from "./newsletter-publication-message";

export class NewsletterPublicationProcessor {
  static async process() {
    const signups = await Repos.NewsletterSignupRepository.list({
      status: VO.NewsletterSignupStatusEnum.active,
    });

    for (const signup of signups) {
      const message = new NewsletterPublicationMessage(signup);

      await message.send(bg.Schema.EmailTo.parse(signup.email));
      await bg.sleep({ ms: bg.Time.Seconds(2).ms });
    }
  }
}
