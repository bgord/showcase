import * as bg from "@bgord/node";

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

  static async delete(data: Pick<Newsletter.VO.NewsletterSignupType, "id">) {
    return infra.db.newsletterSignup.delete({ where: { id: data.id } });
  }

  static async countByEmail(
    where: Pick<Newsletter.VO.NewsletterSignupType, "email">
  ) {
    return infra.db.newsletterSignup.count({ where });
  }

  static async list(filters?: infra.Prisma.NewsletterSignupWhereInput): Promise<
    (Omit<Newsletter.VO.NewsletterSignupType, "createdAt" | "updatedAt"> & {
      createdAt: bg.RelativeDateType;
      updatedAt: bg.RelativeDateType;
    })[]
  > {
    const newsletterSignups = await infra.db.newsletterSignup.findMany({
      orderBy: { createdAt: "desc" },
      where: { ...filters },
    });

    return newsletterSignups.map((newsletterSignup) => ({
      ...newsletterSignup,
      createdAt: bg.RelativeDate.truthy(Number(newsletterSignup.createdAt)),
      updatedAt: bg.RelativeDate.truthy(Number(newsletterSignup.updatedAt)),
      status:
        newsletterSignup.status as Newsletter.VO.NewsletterSignupStatusEnum,
      email: newsletterSignup.email as bg.Schema.EmailToType,
    }));
  }
}
