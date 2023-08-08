import * as Newsletter from "../";

import * as infra from "../../../infra";

export class NewsletterSignupRepository {
  static async request(data: Newsletter.VO.NewsletterSignupType) {
    return infra.db.newsletterSignup.create({ data });
  }

  static async countByEmail(
    where: Pick<Newsletter.VO.NewsletterSignupType, "email">
  ) {
    return infra.db.newsletterSignup.count({ where });
  }
}
