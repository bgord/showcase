import * as Newsletter from "../";

import * as infra from "../../../infra";

export class NewsletterSignupRepository {
  static async request(data: Newsletter.VO.NewsletterSignupType) {
    return infra.db.newsletterSignup.create({ data });
  }

  static async confirm(
    data: Pick<Newsletter.VO.NewsletterSignupType, "id" | "updatedAt">
  ) {
    return infra.db.newsletterSignup.update({
      where: { id: data.id },
      data: {
        updatedAt: data.updatedAt,
        status: Newsletter.VO.NewsletterSignupStatusEnum.active,
      },
    });
  }

  static async countByEmail(
    where: Pick<Newsletter.VO.NewsletterSignupType, "email">
  ) {
    return infra.db.newsletterSignup.count({ where });
  }
}
