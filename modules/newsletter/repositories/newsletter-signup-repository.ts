import * as Newsletter from "../";

import * as infra from "../../../infra";

export class NewsletterSignupRepository {
  static async request(data: Newsletter.VO.NewsletterSignupType) {
    return infra.db.newsletterSignup.create({ data });
  }
}
